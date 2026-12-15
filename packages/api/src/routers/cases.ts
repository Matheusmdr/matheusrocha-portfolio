import { caseStudies, mediaAssets, SERVICE_PILLARS } from "@site-servicos/db";
import { TRPCError } from "@trpc/server";
import { and, asc, desc, eq } from "drizzle-orm";
import { z } from "zod";

import { type CaseStudyWithCover, FALLBACK_CASES } from "../fallback-data";
import { protectedProcedure, publicProcedure, router } from "../index";
import { queryWithFallback } from "../lib/db-fallback";

const listCasesInputSchema = z
	.object({
		pillar: z.enum(SERVICE_PILLARS).optional(),
		featuredOnly: z.boolean().optional(),
		limit: z.number().int().min(1).max(50).optional(),
		includeUnpublished: z.boolean().optional(),
	})
	.optional();

const createCaseInputSchema = z.object({
	slug: z
		.string()
		.min(2)
		.max(120)
		.regex(/^[a-z0-9-]+$/),
	title: z.string().min(3).max(160),
	subtitle: z.string().min(3).max(260),
	serviceId: z.string().uuid().optional(),
	pillar: z.enum(SERVICE_PILLARS),
	clientSegment: z.string().min(2).max(120),
	challenge: z.string().min(10).max(4000),
	solution: z.string().min(10).max(4000),
	architectureSummary: z.string().max(4000).optional(),
	deliverables: z.array(z.string().min(1).max(200)).max(20).default([]),
	stackTags: z.array(z.string().min(1).max(60)).max(20).default([]),
	coverMediaId: z.string().uuid().optional(),
	galleryMediaIds: z.array(z.string().uuid()).max(12).default([]),
	liveUrl: z.string().url().optional(),
	repoUrl: z.string().url().optional(),
	isFeatured: z.boolean().default(false),
	isPublished: z.boolean().default(true),
	sortOrder: z.number().int().min(0).max(999).default(0),
});

export const casesRouter = router({
	list: publicProcedure
		.input(listCasesInputSchema)
		.query(async ({ ctx, input }) => {
			const includeUnpublished = Boolean(
				input?.includeUnpublished && ctx.session,
			);
			const limit = input?.limit ?? 24;

			const filterFallback = (): CaseStudyWithCover[] =>
				FALLBACK_CASES.filter((item) => {
					if (!includeUnpublished && !item.isPublished) return false;
					if (input?.pillar && item.pillar !== input.pillar) return false;
					if (input?.featuredOnly && !item.isFeatured) return false;
					return true;
				})
					.sort((a, b) => a.sortOrder - b.sortOrder)
					.slice(0, limit);

			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const conditions = [];
					if (!includeUnpublished) {
						conditions.push(eq(caseStudies.isPublished, true));
					}
					if (input?.pillar) {
						conditions.push(eq(caseStudies.pillar, input.pillar));
					}
					if (input?.featuredOnly) {
						conditions.push(eq(caseStudies.isFeatured, true));
					}

					const rows = await database
						.select({
							caseStudy: caseStudies,
							coverMedia: mediaAssets,
						})
						.from(caseStudies)
						.leftJoin(mediaAssets, eq(caseStudies.coverMediaId, mediaAssets.id))
						.where(conditions.length > 0 ? and(...conditions) : undefined)
						.orderBy(asc(caseStudies.sortOrder), desc(caseStudies.createdAt))
						.limit(limit);

					return rows.map((row) => ({
						...row.caseStudy,
						coverMedia: row.coverMedia,
					}));
				},
				filterFallback,
			);

			return {
				items: data,
				total: data.length,
				source,
			};
		}),

	bySlug: publicProcedure
		.input(z.object({ slug: z.string().min(1).max(120) }))
		.query(async ({ ctx, input }) => {
			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const [row] = await database
						.select({
							caseStudy: caseStudies,
							coverMedia: mediaAssets,
						})
						.from(caseStudies)
						.leftJoin(mediaAssets, eq(caseStudies.coverMediaId, mediaAssets.id))
						.where(
							and(
								eq(caseStudies.slug, input.slug),
								eq(caseStudies.isPublished, true),
							),
						)
						.limit(1);

					if (!row) {
						return null;
					}

					return {
						...row.caseStudy,
						coverMedia: row.coverMedia,
					};
				},
				() =>
					FALLBACK_CASES.find(
						(item) => item.slug === input.slug && item.isPublished,
					) ?? null,
			);

			if (!data) {
				throw new TRPCError({
					code: "NOT_FOUND",
					message: "Case não encontrado.",
				});
			}

			return {
				item: data,
				source,
			};
		}),

	create: protectedProcedure
		.input(createCaseInputSchema)
		.mutation(async ({ ctx, input }) => {
			if (!ctx.db) {
				throw new TRPCError({
					code: "PRECONDITION_FAILED",
					message:
						"Banco de dados não configurado. Defina DATABASE_URL antes de cadastrar cases.",
				});
			}

			const [created] = await ctx.db
				.insert(caseStudies)
				.values({
					slug: input.slug,
					title: input.title,
					subtitle: input.subtitle,
					serviceId: input.serviceId ?? null,
					pillar: input.pillar,
					clientSegment: input.clientSegment,
					challenge: input.challenge,
					solution: input.solution,
					architectureSummary: input.architectureSummary ?? null,
					deliverables: input.deliverables,
					stackTags: input.stackTags,
					coverMediaId: input.coverMediaId ?? null,
					galleryMediaIds: input.galleryMediaIds,
					liveUrl: input.liveUrl ?? null,
					repoUrl: input.repoUrl ?? null,
					isFeatured: input.isFeatured,
					isPublished: input.isPublished,
					sortOrder: input.sortOrder,
				})
				.returning();

			if (!created) {
				throw new TRPCError({
					code: "INTERNAL_SERVER_ERROR",
					message: "Falha ao salvar o case no banco de dados.",
				});
			}

			return created;
		}),
});
