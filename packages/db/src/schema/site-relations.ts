import { defineRelationsPart } from "drizzle-orm";

import { caseStudies } from "./cases";
import { leadRequests } from "./leads";
import { mediaAssets } from "./media";
import { services } from "./services";

export const siteRelations = defineRelationsPart(
	{ services, caseStudies, leadRequests, mediaAssets },
	(r) => ({
		services: {
			caseStudies: r.many.caseStudies({
				from: r.services.id,
				to: r.caseStudies.serviceId,
			}),
		},
		caseStudies: {
			service: r.one.services({
				from: r.caseStudies.serviceId,
				to: r.services.id,
			}),
			coverMedia: r.one.mediaAssets({
				from: r.caseStudies.coverMediaId,
				to: r.mediaAssets.id,
			}),
		},
		leadRequests: {
			attachmentMedia: r.one.mediaAssets({
				from: r.leadRequests.attachmentMediaId,
				to: r.mediaAssets.id,
			}),
		},
	}),
);
