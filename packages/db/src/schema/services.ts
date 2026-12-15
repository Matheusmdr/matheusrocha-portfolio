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

export const services = pgTable(
	"services",
	{
		id: uuid("id").defaultRandom().primaryKey(),
		slug: text("slug").notNull().unique(),
		pillar: servicePillarEnum("pillar").notNull(),
		title: text("title").notNull(),
		headline: text("headline").notNull(),
		shortDescription: text("short_description").notNull(),
		fullDescription: text("full_description").notNull(),
		deliverables: jsonb("deliverables").$type<string[]>().default([]).notNull(),
		idealFor: jsonb("ideal_for").$type<string[]>().default([]).notNull(),
		stackTags: jsonb("stack_tags").$type<string[]>().default([]).notNull(),
		timelineEstimate: text("timeline_estimate"),
		ctaLabel: text("cta_label").default("Solicitar diagnóstico").notNull(),
		sortOrder: integer("sort_order").default(0).notNull(),
		isFeatured: boolean("is_featured").default(false).notNull(),
		isPublished: boolean("is_published").default(true).notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.defaultNow()
			.$onUpdate(() => /* @__PURE__ */ new Date())
			.notNull(),
	},
	(table) => [
		index("services_pillar_idx").on(table.pillar),
		index("services_published_order_idx").on(
			table.isPublished,
			table.sortOrder,
		),
	],
);

export type Service = typeof services.$inferSelect;
export type NewService = typeof services.$inferInsert;
