import { defineRelations } from "drizzle-orm";

import * as schema from "./schema";
import { siteRelations } from "./schema/site-relations";

export const relations = {
	...defineRelations(schema),
	...schema.authRelations,
	...siteRelations,
};
