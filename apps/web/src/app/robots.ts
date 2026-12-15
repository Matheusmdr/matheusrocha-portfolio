import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: [
					"*",
					"Googlebot",
					"Bingbot",
					"OAI-SearchBot",
					"ChatGPT-User",
					"PerplexityBot",
					"ClaudeBot",
					"Applebot",
				],
				allow: ["/", "/llms.txt", "/privacidade"],
				disallow: ["/api/", "/dashboard", "/login"],
			},
		],
		sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
		host: SITE_CONFIG.url,
	};
}
