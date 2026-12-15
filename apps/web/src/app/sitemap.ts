import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();

	return [
		{
			url: SITE_CONFIG.url,
			lastModified,
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${SITE_CONFIG.url}/privacidade`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.3,
		},
	];
}
