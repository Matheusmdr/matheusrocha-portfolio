import { CursorMarquee } from "@/components/cursor-marquee";
import { AboutSplitSection } from "@/components/sections/about-split-section";
import { DiagnosticSection } from "@/components/sections/diagnostic-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LogoWallSection } from "@/components/sections/logo-wall-section";
import { ManifestoSection } from "@/components/sections/manifesto-section";
import { MethodSection } from "@/components/sections/method-section";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { SolutionsStack } from "@/components/sections/solutions-stack";
import { SITE_CONFIG } from "@/config/site";
import { FAQ_ITEMS, PRODUCTION_PROJECTS } from "@/data/content";

function buildStructuredData() {
	const projectListItems = [
		...PRODUCTION_PROJECTS.map((project, index) => ({
			"@type": "ListItem",
			position: index + 1,
			item: {
				"@type": "SoftwareSourceCode",
				name: project.title.replace(/\.$/, ""),
				url: project.liveUrl,
				...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
				programmingLanguage: [...project.programmingLanguage],
				author: { "@id": `${SITE_CONFIG.url}/#person` },
				description: project.shortSummary,
			},
		})),
		{
			"@type": "ListItem",
			position: PRODUCTION_PROJECTS.length + 1,
			item: {
				"@type": "SoftwareSourceCode",
				name: "Educaba",
				url: "https://educaba-frontend.vercel.app",
				codeRepository: "https://github.com/Matheusmdr/educaba-frontend",
				programmingLanguage: ["TypeScript"],
				author: { "@id": `${SITE_CONFIG.url}/#person` },
				description:
					"Sistema web em Next.js e TypeScript para gestão clínica de pacientes, programas ABA e registros operacionais.",
			},
		},
		{
			"@type": "ListItem",
			position: PRODUCTION_PROJECTS.length + 2,
			item: {
				"@type": "SoftwareSourceCode",
				name: "T2R",
				codeRepository: "https://github.com/Matheusmdr/t2r-website",
				programmingLanguage: ["TypeScript", "PHP"],
				author: { "@id": `${SITE_CONFIG.url}/#person` },
				description:
					"Design de interface no Figma e desenvolvimento completo em Laravel, Inertia.js, React, TypeScript e MySQL.",
			},
		},
		{
			"@type": "ListItem",
			position: PRODUCTION_PROJECTS.length + 3,
			item: {
				"@type": "SoftwareSourceCode",
				name: "CandiFill",
				codeRepository: "https://github.com/Matheusmdr/CandiFill",
				programmingLanguage: ["TypeScript"],
				author: { "@id": `${SITE_CONFIG.url}/#person` },
				description:
					"Extensão de navegador em TypeScript para preenchimento estruturado de candidaturas.",
			},
		},
	];

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Person",
				"@id": `${SITE_CONFIG.url}/#person`,
				name: SITE_CONFIG.legalName,
				alternateName: SITE_CONFIG.name,
				url: SITE_CONFIG.url,
				jobTitle: "Desenvolvedor Full Stack",
				description:
					"Desenvolvedor Full Stack com foco em Front-end e 5+ anos de experiência em produtos web com React, Next.js, TypeScript, Laravel, Vue 3 e Python.",
				address: {
					"@type": "PostalAddress",
					addressLocality: SITE_CONFIG.city,
					addressRegion: SITE_CONFIG.region,
					addressCountry: SITE_CONFIG.country,
				},
				alumniOf: {
					"@type": "CollegeOrUniversity",
					name: "Universidade Estadual Paulista (UNESP)",
				},
				knowsLanguage: ["pt-BR", "en"],
				knowsAbout: [
					"React",
					"Next.js",
					"TypeScript",
					"Laravel",
					"Inertia.js",
					"Vue 3",
					"Node.js",
					"Python",
					"FastAPI",
					"PostgreSQL",
					"MySQL",
					"Docker",
				],
				sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
			},
			{
				"@type": "WebSite",
				"@id": `${SITE_CONFIG.url}/#website`,
				url: SITE_CONFIG.url,
				name: `${SITE_CONFIG.name} | Desenvolvedor Full Stack`,
				inLanguage: SITE_CONFIG.language,
				publisher: {
					"@id": `${SITE_CONFIG.url}/#person`,
				},
			},
			{
				"@type": "ItemList",
				"@id": `${SITE_CONFIG.url}/#projetos`,
				name: "Projetos e Sistemas Web em Produção",
				itemListElement: projectListItems,
			},
			{
				"@type": "FAQPage",
				"@id": `${SITE_CONFIG.url}/#faq`,
				mainEntity: FAQ_ITEMS.map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: item.answer,
					},
				})),
			},
		],
	};
}

export default function HomePage() {
	const jsonLd = buildStructuredData();

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<CursorMarquee />
			<main
				id="conteudo-principal"
				data-page-theme="light"
				className="flex-1 bg-[var(--theme-bg)] text-[var(--theme-text-primary)] transition-colors duration-500"
			>
				<HeroSection />
				<ManifestoSection />
				<LogoWallSection />
				<ProjectsShowcase />
				<MethodSection />
				<SolutionsStack />
				<AboutSplitSection />
				<FaqSection />
				<DiagnosticSection />
			</main>
		</>
	);
}
