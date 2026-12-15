import { protectedProcedure, publicProcedure, router } from "../index";
import { casesRouter } from "./cases";
import { leadsRouter } from "./leads";
import { mediaRouter } from "./media";
import { servicesRouter } from "./services";

export const appRouter = router({
	healthCheck: publicProcedure.query(() => {
		return "OK";
	}),
	systemStatus: publicProcedure.query(({ ctx }) => {
		return {
			ok: true,
			databaseConfigured: Boolean(ctx.db),
			storageConfigured: ctx.storage.isConfigured,
			storageBucket: ctx.storage.bucket,
		};
	}),
	privateData: protectedProcedure.query(({ ctx }) => {
		return {
			message: "This is private",
			user: ctx.session.user,
		};
	}),
	services: servicesRouter,
	cases: casesRouter,
	leads: leadsRouter,
	media: mediaRouter,
});

export type AppRouter = typeof appRouter;
