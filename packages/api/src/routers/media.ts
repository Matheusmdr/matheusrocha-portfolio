import {
	MEDIA_KINDS,
	MEDIA_VISIBILITIES,
	type MediaAsset,
	mediaAssets,
} from "@site-servicos/db";
import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";

import { fallbackMediaStore } from "../fallback-data";
import { protectedProcedure, publicProcedure, router } from "../index";
import { queryWithFallback } from "../lib/db-fallback";
import {
	ALLOWED_MEDIA_MIME_TYPES,
	MAX_MEDIA_SIZE_BYTES,
} from "../storage/supabase";

const createUploadUrlInputSchema = z.object({
	fileName: z.string().trim().min(1).max(180),
	mimeType: z.enum(ALLOWED_MEDIA_MIME_TYPES),
	sizeBytes: z.number().int().positive().max(MAX_MEDIA_SIZE_BYTES),
	kind: z.enum(MEDIA_KINDS),
	folder: z.string().trim().max(120).optional(),
	upsert: z.boolean().optional(),
});

const registerAssetInputSchema = z.object({
	bucket: z.string().trim().min(1).max(100).optional(),
	storagePath: z.string().trim().min(1).max(500),
	fileName: z.string().trim().min(1).max(180),
	mimeType: z.enum(ALLOWED_MEDIA_MIME_TYPES),
	sizeBytes: z.number().int().positive().max(MAX_MEDIA_SIZE_BYTES).optional(),
	kind: z.enum(MEDIA_KINDS),
	altText: z.string().trim().max(240).optional(),
	visibility: z.enum(MEDIA_VISIBILITIES).optional(),
});

function assertUploadPermission(
	kind: (typeof MEDIA_KINDS)[number],
	hasSession: boolean,
) {
	if (kind !== "briefing-attachment" && !hasSession) {
		throw new TRPCError({
			code: "UNAUTHORIZED",
			message:
				"Autenticação necessária para enviar mídias de portfólio ou serviços.",
		});
	}
}

export const mediaRouter = router({
	status: publicProcedure.query(({ ctx }) => {
		return {
			configured: ctx.storage.isConfigured,
			bucket: ctx.storage.bucket,
			maxFileSizeBytes: MAX_MEDIA_SIZE_BYTES,
			allowedMimeTypes: ALLOWED_MEDIA_MIME_TYPES,
		};
	}),

	createUploadUrl: publicProcedure
		.input(createUploadUrlInputSchema)
		.mutation(async ({ ctx, input }) => {
			assertUploadPermission(input.kind, Boolean(ctx.session));

			const isPublic = input.kind !== "briefing-attachment";
			const path = ctx.storage.buildPath(
				input.kind,
				input.fileName,
				input.folder,
			);

			const result = await ctx.storage.createSignedUploadUrl({
				path,
				upsert: input.upsert ?? false,
				isPublic,
			});

			if (!result.ok) {
				throw new TRPCError({
					code:
						result.reason === "NOT_CONFIGURED"
							? "PRECONDITION_FAILED"
							: "INTERNAL_SERVER_ERROR",
					message: result.message,
				});
			}

			return {
				bucket: result.bucket,
				path: result.path,
				signedUrl: result.signedUrl,
				token: result.token,
				publicUrl: result.publicUrl,
				visibility: isPublic ? ("public" as const) : ("private" as const),
			};
		}),

	registerAsset: publicProcedure
		.input(registerAssetInputSchema)
		.mutation(async ({ ctx, input }) => {
			assertUploadPermission(input.kind, Boolean(ctx.session));

			const targetBucket = input.bucket || ctx.storage.bucket;
			const visibility =
				input.kind === "briefing-attachment"
					? ("private" as const)
					: (input.visibility ?? "public");
			const publicUrl =
				visibility === "public"
					? ctx.storage.getPublicUrl(input.storagePath, targetBucket)
					: null;

			const createFallbackMedia = (): MediaAsset => {
				const asset: MediaAsset = {
					id: crypto.randomUUID(),
					bucket: targetBucket,
					storagePath: input.storagePath,
					publicUrl,
					fileName: input.fileName,
					mimeType: input.mimeType,
					sizeBytes: input.sizeBytes ?? null,
					kind: input.kind,
					altText: input.altText ?? null,
					visibility,
					createdAt: new Date(),
				};
				fallbackMediaStore.unshift(asset);
				return asset;
			};

			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const [created] = await database
						.insert(mediaAssets)
						.values({
							bucket: targetBucket,
							storagePath: input.storagePath,
							publicUrl,
							fileName: input.fileName,
							mimeType: input.mimeType,
							sizeBytes: input.sizeBytes ?? null,
							kind: input.kind,
							altText: input.altText ?? null,
							visibility,
						})
						.returning();

					if (!created) {
						throw new TRPCError({
							code: "INTERNAL_SERVER_ERROR",
							message: "Falha ao registrar metadados da mídia.",
						});
					}

					return created;
				},
				createFallbackMedia,
			);

			return {
				asset: data,
				persisted: source === "database",
			};
		}),

	getSignedUrl: protectedProcedure
		.input(
			z
				.object({
					mediaId: z.string().uuid().optional(),
					storagePath: z.string().trim().min(1).max(500).optional(),
					bucket: z.string().trim().min(1).max(100).optional(),
					expiresInSeconds: z.number().int().min(30).max(3600).default(300),
				})
				.refine((value) => Boolean(value.mediaId || value.storagePath), {
					message: "Informe mediaId ou storagePath.",
				}),
		)
		.query(async ({ ctx, input }) => {
			let targetPath = input.storagePath;
			let targetBucket = input.bucket;

			if (input.mediaId) {
				const { data: asset } = await queryWithFallback(
					ctx.db,
					async (database) => {
						const [row] = await database
							.select()
							.from(mediaAssets)
							.where(eq(mediaAssets.id, input.mediaId as string))
							.limit(1);
						return row ?? null;
					},
					() =>
						fallbackMediaStore.find((item) => item.id === input.mediaId) ??
						null,
				);

				if (!asset) {
					throw new TRPCError({
						code: "NOT_FOUND",
						message: "Mídia não encontrada.",
					});
				}
				targetPath = asset.storagePath;
				targetBucket = asset.bucket;
			}

			if (!targetPath) {
				throw new TRPCError({
					code: "BAD_REQUEST",
					message: "Caminho do arquivo no Storage não informado.",
				});
			}

			const signed = await ctx.storage.createSignedDownloadUrl({
				path: targetPath,
				bucket: targetBucket,
				expiresInSeconds: input.expiresInSeconds,
			});

			if (!signed.ok) {
				throw new TRPCError({
					code:
						signed.reason === "NOT_CONFIGURED"
							? "PRECONDITION_FAILED"
							: "INTERNAL_SERVER_ERROR",
					message: signed.message,
				});
			}

			return {
				signedUrl: signed.signedUrl,
				bucket: signed.bucket,
				path: signed.path,
				expiresInSeconds: signed.expiresInSeconds,
			};
		}),

	list: protectedProcedure
		.input(
			z
				.object({
					kind: z.enum(MEDIA_KINDS).optional(),
					limit: z.number().int().min(1).max(100).default(30),
				})
				.optional(),
		)
		.query(async ({ ctx, input }) => {
			const limit = input?.limit ?? 30;
			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) =>
					database
						.select()
						.from(mediaAssets)
						.where(input?.kind ? eq(mediaAssets.kind, input.kind) : undefined)
						.orderBy(desc(mediaAssets.createdAt))
						.limit(limit),
				() =>
					fallbackMediaStore
						.filter((item) => !input?.kind || item.kind === input.kind)
						.slice(0, limit),
			);

			return {
				items: data,
				total: data.length,
				source:
					source === "database"
						? ("database" as const)
						: ("memory-fallback" as const),
			};
		}),
});
