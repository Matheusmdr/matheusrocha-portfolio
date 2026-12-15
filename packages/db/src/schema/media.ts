import {
	index,
	integer,
	pgTable,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";

import { mediaKindEnum, mediaVisibilityEnum } from "./enums";

export const mediaAssets = pgTable(
	"media_assets",
	{
		id: uuid("id").defaultRandom().primaryKey(),
		bucket: text("bucket").notNull(),
		storagePath: text("storage_path").notNull().unique(),
		publicUrl: text("public_url"),
		fileName: text("file_name").notNull(),
		mimeType: text("mime_type").notNull(),
		sizeBytes: integer("size_bytes"),
		kind: mediaKindEnum("kind").notNull(),
		altText: text("alt_text"),
		visibility: mediaVisibilityEnum("visibility").default("public").notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
	},
	(table) => [
		index("media_assets_kind_idx").on(table.kind),
		index("media_assets_visibility_idx").on(table.visibility),
	],
);

export type MediaAsset = typeof mediaAssets.$inferSelect;
export type NewMediaAsset = typeof mediaAssets.$inferInsert;
