import type { Database } from "@site-servicos/db";

export type DataSourceMode = "database" | "fallback";

const RECOVERABLE_PG_CODES = new Set([
	"42P01", // undefined_table (schema ainda não aplicado via db:push/migrate)
	"42703", // undefined_column
	"3D000", // invalid_catalog_name
	"08001", // sqlclient_unable_to_establish_sqlconnection
	"08006", // connection_failure
	"ECONNREFUSED",
	"ENOTFOUND",
]);

function isRecoverableDbError(error: unknown): boolean {
	if (!error || typeof error !== "object") {
		return false;
	}

	const maybeError = error as {
		code?: unknown;
		cause?: unknown;
		message?: unknown;
	};

	if (
		typeof maybeError.code === "string" &&
		RECOVERABLE_PG_CODES.has(maybeError.code)
	) {
		return true;
	}

	if (maybeError.cause && isRecoverableDbError(maybeError.cause)) {
		return true;
	}

	if (typeof maybeError.message === "string") {
		return (
			maybeError.message.includes("ECONNREFUSED") ||
			maybeError.message.includes("does not exist")
		);
	}

	return false;
}

export async function queryWithFallback<T>(
	db: Database | null,
	queryFn: (database: Database) => Promise<T>,
	fallbackFn: () => T | Promise<T>,
): Promise<{ data: T; source: DataSourceMode }> {
	if (!db) {
		return {
			data: await fallbackFn(),
			source: "fallback",
		};
	}

	try {
		const data = await queryFn(db);
		return {
			data,
			source: "database",
		};
	} catch (error) {
		if (isRecoverableDbError(error)) {
			console.warn(
				"[api] Banco indisponível ou schema não aplicado; usando fallback local.",
				error instanceof Error ? error.message : error,
			);
			return {
				data: await fallbackFn(),
				source: "fallback",
			};
		}
		throw error;
	}
}
