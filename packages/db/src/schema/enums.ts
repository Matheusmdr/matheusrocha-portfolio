import { pgEnum } from "drizzle-orm/pg-core";

export const SERVICE_PILLARS = [
	"web-systems",
	"whatsapp-ai",
	"instagram-workflows",
	"integrations-api",
	"seo-geo",
] as const;

export type ServicePillar = (typeof SERVICE_PILLARS)[number];

export const LEAD_BUDGETS = [
	"under-5k",
	"5k-15k",
	"15k-30k",
	"above-30k",
	"to-define",
] as const;

export type LeadBudget = (typeof LEAD_BUDGETS)[number];

export const LEAD_URGENCIES = [
	"immediate",
	"this-month",
	"next-quarter",
	"flexible",
] as const;

export type LeadUrgency = (typeof LEAD_URGENCIES)[number];

export const LEAD_STATUSES = [
	"new",
	"qualified",
	"contacted",
	"proposal_sent",
	"archived",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const MEDIA_KINDS = [
	"case-cover",
	"case-gallery",
	"service-visual",
	"briefing-attachment",
	"og-image",
] as const;

export type MediaKind = (typeof MEDIA_KINDS)[number];

export const MEDIA_VISIBILITIES = ["public", "private"] as const;

export type MediaVisibility = (typeof MEDIA_VISIBILITIES)[number];

export const LEAD_PRIMARY_NEEDS = [
	"Site, landing page ou sistema web",
	"Agente de IA no WhatsApp ou automação de Instagram",
	"Integração entre sistemas, CRM ou ERP",
	"SEO técnico e visibilidade em buscadores/IAs",
	"Mais de uma frente (descrevo abaixo)",
] as const;

export type LeadPrimaryNeed = (typeof LEAD_PRIMARY_NEEDS)[number];

export const servicePillarEnum = pgEnum("service_pillar", SERVICE_PILLARS);
export const leadBudgetEnum = pgEnum("lead_budget", LEAD_BUDGETS);
export const leadUrgencyEnum = pgEnum("lead_urgency", LEAD_URGENCIES);
export const leadStatusEnum = pgEnum("lead_status", LEAD_STATUSES);
export const mediaKindEnum = pgEnum("media_kind", MEDIA_KINDS);
export const mediaVisibilityEnum = pgEnum(
	"media_visibility",
	MEDIA_VISIBILITIES,
);
