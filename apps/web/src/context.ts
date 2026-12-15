import type { Context as ApiContext } from "@site-servicos/api/context";
import type { NextRequest } from "next/server";

import { auth, db, storage } from "./services";

export async function createContext(req: NextRequest): Promise<ApiContext> {
	let session: ApiContext["session"] = null;

	if (auth) {
		try {
			session = await auth.api.getSession({
				headers: req.headers,
			});
		} catch (error) {
			console.warn(
				"[web] Falha ao ler sessão (verifique DATABASE_URL/auth):",
				error instanceof Error ? error.message : error,
			);
			session = null;
		}
	}

	return {
		db,
		session,
		storage,
	};
}

export type Context = Awaited<ReturnType<typeof createContext>>;
