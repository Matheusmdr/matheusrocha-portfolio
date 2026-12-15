import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import {
	leadBudgetEnum,
	leadStatusEnum,
	leadUrgencyEnum,
	servicePillarEnum,
} from "./enums";
import { mediaAssets } from "./media";

export const leadRequests = pgTable(
	"lead_requests",
	{
		id: uuid("id").defaultRandom().primaryKey(),
		name: text("name").notNull(),
		contact: text("contact").notNull(),
		email: text("email"),
		whatsapp: text("whatsapp"),
		company: text("company"),
		role: text("role"),
		websiteUrl: text("website_url"),
		primaryNeed: text("primary_need").notNull(),
		servicePillar: servicePillarEnum("service_pillar"),
		serviceSlug: text("service_slug"),
		projectGoal: text("project_goal").notNull(),
		currentStack: text("current_stack"),
		budgetRange: leadBudgetEnum("budget_range").default("to-define").notNull(),
		urgency: leadUrgencyEnum("urgency").default("flexible").notNull(),
		attachmentMediaId: uuid("attachment_media_id").references(
			() => mediaAssets.id,
			{
				onDelete: "set null",
			},
		),
		attachmentUrl: text("attachment_url"),
		sourcePath: text("source_path"),
		utmSource: text("utm_source"),
		utmMedium: text("utm_medium"),
		utmCampaign: text("utm_campaign"),
		status: leadStatusEnum("status").default("new").notNull(),
		internalNotes: text("internal_notes"),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.defaultNow()
			.$onUpdate(() => /* @__PURE__ */ new Date())
			.notNull(),
	},
	(table) => [
		index("lead_requests_status_created_idx").on(table.status, table.createdAt),
		index("lead_requests_pillar_idx").on(table.servicePillar),
		index("lead_requests_email_idx").on(table.email),
	],
);

export type LeadRequest = typeof leadRequests.$inferSelect;
export type NewLeadRequest = typeof leadRequests.$inferInsert;
