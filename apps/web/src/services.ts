import { createSupabaseStorage } from "@site-servicos/api/storage";
import { createAuth } from "@site-servicos/auth";
import { createDb } from "@site-servicos/db";

import { ENV } from "./env.server";

export const db = createDb(ENV);
export const auth = createAuth(ENV, db);
export const storage = createSupabaseStorage(ENV);
