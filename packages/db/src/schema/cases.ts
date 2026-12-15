import {
	boolean,
	index,
	integer,
	jsonb,
	pgTable,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";

import { servicePillarEnum } from "./enums";
import { mediaAssets } from "./media";
import { services } from "./services";

export const caseStudies = pgTable(
	"case_studies",
	{
		id: uuid("id").defaultRandom().primaryKey(),
		slug: text("slug").notNull().unique(),
		title: text("title").notNull(),
		subtitle: text("subtitle").notNull(),
		serviceId: uuid("service_id").references(() => services.id, {
			onDelete: "set null",
		}),
		pillar: servicePillarEnum("pillar").notNull(),
		clientSegment: text("client_segment").notNull(),
		challenge: text("challenge").notNull(),
		solution: text("solution").notNull(),
		architectureSummary: text("architecture_summary"),
		deliverables: jsonb("deliverables").$type<string[]>().default([]).notNull(),
		stackTags: jsonb("stack_tags").$type<string[]>().default([]).notNull(),
		coverMediaId: uuid("cover_media_id").references(() => mediaAssets.id, {
			onDelete: "set null",
		}),
		galleryMediaIds: jsonb("gallery_media_ids")
			.$type<string[]>()
			.default([])
			.notNull(),
		liveUrl: text("live_url"),
		repoUrl: text("repo_url"),
		isFeatured: boolean("is_featured").default(false).notNull(),
		isPublished: boolean("is_published").default(true).notNull(),
		sortOrder: integer("sort_order").default(0).notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.defaultNow()
			.$onUpdate(() => /* @__PURE__ */ new Date())
			.notNull(),
	},
	(table) => [
		index("case_studies_pillar_idx").on(table.pillar),
		index("case_studies_service_idx").on(table.serviceId),
		index("case_studies_published_order_idx").on(
			table.isPublished,
			table.sortOrder,
		),
	],
);

export type CaseStudy = typeof caseStudies.$inferSelect;
export type NewCaseStudy = typeof caseStudies.$inferInsert;
