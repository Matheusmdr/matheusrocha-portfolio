import {
	LEAD_BUDGETS,
	LEAD_PRIMARY_NEEDS,
	LEAD_STATUSES,
	LEAD_URGENCIES,
	type LeadPrimaryNeed,
	type LeadRequest,
	leadRequests,
	SERVICE_PILLARS,
	type ServicePillar,
} from "@site-servicos/db";
import { TRPCError } from "@trpc/server";
import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";

import { fallbackLeadStore } from "../fallback-data";
import { protectedProcedure, publicProcedure, router } from "../index";
import { queryWithFallback } from "../lib/db-fallback";

const optionalTrimmed = (max: number) =>
	z
		.string()
		.trim()
		.max(max)
		.optional()
		.transform((value) => (value && value.length > 0 ? value : undefined));

const emailCheckSchema = z.string().email();

function isBrazilianPhone(value: string): boolean {
	const digits = value.replace(/\D/g, "");
	// Aceita DDD + número (10 ou 11 dígitos) ou com DDI +55 (12 ou 13 dígitos)
	if (digits.length === 10 || digits.length === 11) {
		return true;
	}
	if (
		(digits.length === 12 || digits.length === 13) &&
		digits.startsWith("55")
	) {
		return true;
	}
	return false;
}

function parseContact(rawContact: string): {
	email: string | null;
	whatsapp: string | null;
	valid: boolean;
} {
	const trimmed = rawContact.trim();
	if (emailCheckSchema.safeParse(trimmed).success) {
		return { email: trimmed, whatsapp: null, valid: true };
	}
	if (isBrazilianPhone(trimmed)) {
		return { email: null, whatsapp: trimmed, valid: true };
	}
	return { email: null, whatsapp: null, valid: false };
}

const PRIMARY_NEED_TO_PILLAR: Record<LeadPrimaryNeed, ServicePillar | null> = {
	"Site, landing page ou sistema web": "web-systems",
	"Agente de IA no WhatsApp ou automação de Instagram": "whatsapp-ai",
	"Integração entre sistemas, CRM ou ERP": "integrations-api",
	"SEO técnico e visibilidade em buscadores/IAs": "seo-geo",
	"Mais de uma frente (descrevo abaixo)": null,
};

export const submitLeadInputSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, "Informe seu nome para sabermos com quem falar.")
		.max(120, "O nome pode ter no máximo 120 caracteres."),
	company: optionalTrimmed(120),
	contact: z
		.string()
		.trim()
		.min(
			1,
			"Informe um WhatsApp com DDD ou um endereço de e-mail para receber o retorno.",
		)
		.max(180)
		.refine((value) => parseContact(value).valid, {
			message:
				"Confira o contato digitado: use um e-mail válido (nome@empresa.com) ou telefone com DDD.",
		}),
	primaryNeed: z.enum(LEAD_PRIMARY_NEEDS, {
		error: "Selecione a frente principal que você quer avaliar.",
	}),
	currentScenario: z
		.string()
		.trim()
		.min(
			15,
			"Descreva seu cenário em pelo menos uma frase curta para prepararmos uma análise útil.",
		)
		.max(4000),
	websiteUrl: optionalTrimmed(255),
	servicePillar: z.enum(SERVICE_PILLARS).optional(),
	serviceSlug: optionalTrimmed(120),
	role: optionalTrimmed(80),
	currentStack: optionalTrimmed(500),
	budgetRange: z.enum(LEAD_BUDGETS).default("to-define"),
	urgency: z.enum(LEAD_URGENCIES).default("flexible"),
	attachmentMediaId: z.string().uuid().optional(),
	attachmentUrl: optionalTrimmed(1000),
	sourcePath: optionalTrimmed(255),
	utmSource: optionalTrimmed(120),
	utmMedium: optionalTrimmed(120),
	utmCampaign: optionalTrimmed(120),
});

const listLeadsInputSchema = z
	.object({
		status: z.enum(LEAD_STATUSES).optional(),
		pillar: z.enum(SERVICE_PILLARS).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).max(5000).optional(),
	})
	.optional();

export const leadsRouter = router({
	submit: publicProcedure
		.input(submitLeadInputSchema)
		.mutation(async ({ ctx, input }) => {
			const parsedContact = parseContact(input.contact);
			const resolvedPillar =
				input.servicePillar ?? PRIMARY_NEED_TO_PILLAR[input.primaryNeed];

			const createFallbackLead = (): LeadRequest => {
				const now = new Date();
				const item: LeadRequest = {
					id: crypto.randomUUID(),
					name: input.name,
					contact: input.contact,
					email: parsedContact.email,
					whatsapp: parsedContact.whatsapp,
					company: input.company ?? null,
					role: input.role ?? null,
					websiteUrl: input.websiteUrl ?? null,
					primaryNeed: input.primaryNeed,
					servicePillar: resolvedPillar,
					serviceSlug: input.serviceSlug ?? null,
					projectGoal: input.currentScenario,
					currentStack: input.currentStack ?? null,
					budgetRange: input.budgetRange,
					urgency: input.urgency,
					attachmentMediaId: input.attachmentMediaId ?? null,
					attachmentUrl: input.attachmentUrl ?? null,
					sourcePath: input.sourcePath ?? null,
					utmSource: input.utmSource ?? null,
					utmMedium: input.utmMedium ?? null,
					utmCampaign: input.utmCampaign ?? null,
					status: "new",
					internalNotes: null,
					createdAt: now,
					updatedAt: now,
				};
				fallbackLeadStore.unshift(item);
				return item;
			};

			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const [created] = await database
						.insert(leadRequests)
						.values({
							name: input.name,
							contact: input.contact,
							email: parsedContact.email,
							whatsapp: parsedContact.whatsapp,
							company: input.company ?? null,
							role: input.role ?? null,
							websiteUrl: input.websiteUrl ?? null,
							primaryNeed: input.primaryNeed,
							servicePillar: resolvedPillar,
							serviceSlug: input.serviceSlug ?? null,
							projectGoal: input.currentScenario,
							currentStack: input.currentStack ?? null,
							budgetRange: input.budgetRange,
							urgency: input.urgency,
							attachmentMediaId: input.attachmentMediaId ?? null,
							attachmentUrl: input.attachmentUrl ?? null,
							sourcePath: input.sourcePath ?? null,
							utmSource: input.utmSource ?? null,
							utmMedium: input.utmMedium ?? null,
							utmCampaign: input.utmCampaign ?? null,
						})
						.returning();

					if (!created) {
						throw new TRPCError({
							code: "INTERNAL_SERVER_ERROR",
							message: "Não foi possível registrar seu diagnóstico.",
						});
					}

					return created;
				},
				createFallbackLead,
			);

			return {
				lead: {
					id: data.id,
					status: data.status,
					primaryNeed: data.primaryNeed,
					servicePillar: data.servicePillar,
					createdAt: data.createdAt,
				},
				persisted: source === "database",
				storageMode:
					source === "database"
						? ("database" as const)
						: ("memory-fallback" as const),
			};
		}),

	list: protectedProcedure
		.input(listLeadsInputSchema)
		.query(async ({ ctx, input }) => {
			const limit = input?.limit ?? 20;
			const offset = input?.offset ?? 0;

			const filterFallback = () =>
				fallbackLeadStore
					.filter((item) => {
						if (input?.status && item.status !== input.status) return false;
						if (input?.pillar && item.servicePillar !== input.pillar)
							return false;
						return true;
					})
					.slice(offset, offset + limit);

			const { data, source } = await queryWithFallback(
				ctx.db,
				async (database) => {
					const conditions = [];
					if (input?.status) {
						conditions.push(eq(leadRequests.status, input.status));
					}
					if (input?.pillar) {
						conditions.push(eq(leadRequests.servicePillar, input.pillar));
					}

					return database
						.select()
						.from(leadRequests)
						.where(conditions.length > 0 ? and(...conditions) : undefined)
						.orderBy(desc(leadRequests.createdAt))
						.limit(limit)
						.offset(offset);
				},
				filterFallback,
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

	updateStatus: protectedProcedure
		.input(
			z.object({
				id: z.string().uuid(),
				status: z.enum(LEAD_STATUSES),
				internalNotes: z.string().max(4000).optional(),
			}),
		)
		.mutation(async ({ ctx, input }) => {
			if (!ctx.db) {
				const existing = fallbackLeadStore.find((item) => item.id === input.id);
				if (!existing) {
					throw new TRPCError({
						code: "NOT_FOUND",
						message: "Lead não encontrado no fallback em memória.",
					});
				}
				existing.status = input.status;
				if (input.internalNotes !== undefined) {
					existing.internalNotes = input.internalNotes;
				}
				existing.updatedAt = new Date();
				return {
					item: existing,
					storageMode: "memory-fallback" as const,
				};
			}

			const [updated] = await ctx.db
				.update(leadRequests)
				.set({
					status: input.status,
					...(input.internalNotes !== undefined
						? { internalNotes: input.internalNotes }
						: {}),
				})
				.where(eq(leadRequests.id, input.id))
				.returning();

			if (!updated) {
				throw new TRPCError({
					code: "NOT_FOUND",
					message: "Lead não encontrado.",
				});
			}

			return {
				item: updated,
				storageMode: "database" as const,
			};
		}),
});
