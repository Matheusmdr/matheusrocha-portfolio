import { drizzle } from "drizzle-orm/node-postgres";

import type { DatabaseConfig } from "./config";
import { relations } from "./relations";

function createPostgresDb(connectionString: string) {
	return drizzle(connectionString, { relations });
}

export type Database = ReturnType<typeof createPostgresDb>;

export function createDb(env: DatabaseConfig): Database | null {
	const url = env.DATABASE_URL?.trim();
	if (!url) {
		return null;
	}
	return createPostgresDb(url);
}

export function isDatabaseConfigured(db: Database | null): db is Database {
	return db !== null;
}

export * from "./config";
export * from "./schema";
