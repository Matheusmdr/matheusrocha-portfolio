import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import type { Database } from "@site-servicos/db";
import * as schema from "@site-servicos/db/schema/auth";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

export type AuthConfig = {
	BETTER_AUTH_URL?: string;
	BETTER_AUTH_SECRET?: string;
};

function createBetterAuth(env: Required<AuthConfig>, database: Database) {
	return betterAuth({
		database: drizzleAdapter(database, {
			provider: "pg",
			schema,
		}),
		trustedOrigins: [env.BETTER_AUTH_URL],
		emailAndPassword: { enabled: true },
		secret: env.BETTER_AUTH_SECRET,
		baseURL: env.BETTER_AUTH_URL,
		plugins: [nextCookies()],
	});
}

export type Auth = ReturnType<typeof createBetterAuth>;

export function createAuth(
	env: AuthConfig,
	database: Database | null,
): Auth | null {
	const secret = env.BETTER_AUTH_SECRET?.trim();
	const baseUrl = env.BETTER_AUTH_URL?.trim();

	if (!database || !secret || !baseUrl) {
		return null;
	}

	return createBetterAuth(
		{
			BETTER_AUTH_SECRET: secret,
			BETTER_AUTH_URL: baseUrl,
		},
		database,
	);
}

export type Session = Auth["$Infer"]["Session"];
