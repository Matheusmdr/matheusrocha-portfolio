import type { Session } from "@site-servicos/auth";
import type { Database } from "@site-servicos/db";

import type { SupabaseStorageService } from "./storage/supabase";

export type Context = {
	session: Session | null;
	db: Database | null;
	storage: SupabaseStorageService;
};
