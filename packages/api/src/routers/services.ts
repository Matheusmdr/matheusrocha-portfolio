import { SERVICE_PILLARS, services } from "@site-servicos/db";
import { TRPCError } from "@trpc/server";
import { and, asc, eq } from "drizzle-orm";
import { z } from "zod";
import { FALLBACK_SERVICES } from "../fallback-data";
import { publicProcedure, router } from "../index";
import { queryWithFallback } from "../lib/db-fallback";

const listServicesInputSchema = z
	.object({
		pillar: z.enum(SERVICE_PILLARS).optional(),
		featuredOnly: z.boolean().optional(),
		includeUnpublished: z.boolean().optional(),
	})
	.optional();

export const servicesRouter = router({
	list: publicProcedure
		.input(listServicesInputSchema)
		.query(async ({ ctx, input }) => {
			const includeUnpublished = Boolean(
				input?.includeUnpublished && ctx.session,
			);

			const filterFallback = () =>
				FALLBACK_SERVICES.filter((item) => {
					if (!includeUnpublished && !item.isPublished) return false;
					if (input?.pillar && item.pillar !== input.pillar) return false;
					if (input?.featuredOnly && !item.isFeatured) return false;
					return true;
				}).sort((a, b) => a.sortOrder - b.sortOrder);

			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const conditions = [];
					if (!includeUnpublished) {
						conditions.push(eq(services.isPublished, true));
					}
					if (input?.pillar) {
						conditions.push(eq(services.pillar, input.pillar));
					}
					if (input?.featuredOnly) {
						conditions.push(eq(services.isFeatured, true));
					}

					const rows = await database
						.select()
						.from(services)
						.where(conditions.length > 0 ? and(...conditions) : undefined)
						.orderBy(asc(services.sortOrder), asc(services.createdAt));

					if (rows.length === 0 && !includeUnpublished) {
						return {
							items: filterFallback(),
							usedSeedFallback: true,
						};
					}

					return {
						items: rows,
						usedSeedFallback: false,
					};
				},
				() => ({
					items: filterFallback(),
					usedSeedFallback: true,
				}),
			);

			return {
				items: data.items,
				total: data.items.length,
				source: data.usedSeedFallback ? ("fallback" as const) : source,
			};
		}),

	bySlug: publicProcedure
		.input(z.object({ slug: z.string().min(1).max(120) }))
		.query(async ({ ctx, input }) => {
			const findFallback = () =>
				FALLBACK_SERVICES.find(
					(item) => item.slug === input.slug && item.isPublished,
				) ?? null;

			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const [row] = await database
						.select()
						.from(services)
						.where(
							and(
								eq(services.slug, input.slug),
								eq(services.isPublished, true),
							),
						)
						.limit(1);

					if (!row) {
						const fallbackItem = findFallback();
						return {
							item: fallbackItem,
							usedFallback: Boolean(fallbackItem),
						};
					}

					return {
						item: row,
						usedFallback: false,
					};
				},
				() => ({
					item: findFallback(),
					usedFallback: true,
				}),
			);

			if (!data.item) {
				throw new TRPCError({
					code: "NOT_FOUND",
					message: "Serviço não encontrado.",
				});
			}

			return {
				item: data.item,
				source: data.usedFallback ? ("fallback" as const) : source,
			};
		}),
});
