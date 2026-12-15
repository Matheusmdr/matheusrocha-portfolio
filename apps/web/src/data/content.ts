import type { LeadPrimaryNeed } from "@site-servicos/db";

export interface ContactTopicOption {
	value: LeadPrimaryNeed;
	label: string;
}

export const PRIMARY_NEED_OPTIONS: readonly LeadPrimaryNeed[] = [
	"Site, landing page ou sistema web",
	"Agente de IA no WhatsApp ou automação de Instagram",
	"Integração entre sistemas, CRM ou ERP",
	"SEO técnico e visibilidade em buscadores/IAs",
	"Mais de uma frente (descrevo abaixo)",
];

export const PORTFOLIO_CONTACT_TOPICS: readonly ContactTopicOption[] = [
	{
		value: "Site, landing page ou sistema web",
		label: "Oportunidade / Vaga Full Stack ou Front-end",
	},
	{
		value: "Integração entre sistemas, CRM ou ERP",
		label: "Projeto web, plataforma ou integração",
	},
	{
		value: "Agente de IA no WhatsApp ou automação de Instagram",
		label: "Produto SaaS ou automação com IA",
	},
	{
		value: "Mais de uma frente (descrevo abaixo)",
		label: "Outro assunto / Networking técnico",
	},
];

export interface NavItem {
	href: string;
	label: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
	{ href: "/#projetos", label: "Projetos" },
	{ href: "/#solucoes", label: "Especialidades" },
	{ href: "/#metodo", label: "Trajetória" },
	{ href: "/#sobre", label: "Sobre" },
	{ href: "/#faq", label: "FAQ" },
];

export const ROTATING_MANIFESTO_WORDS = [
	"produtos.",
	"equipes.",
	"operações.",
	"usuários.",
	"negócios.",
] as const;

export interface ProductionProject {
	id:
		| "seguro-light"
		| "irpp"
		| "vida-radiologia"
		| "petroplus"
		| "otologic"
		| "vo-jorge";
	title: string;
	shortSummary: string;
	contextTag: string;
	imageSrc: string;
	imageAlt: string;
	liveUrl: string;
	repoUrl?: string;
	challenge: string;
	delivery: string;
	stack: readonly string[];
	accentLabel: string;
	programmingLanguage: readonly string[];
}

export const PRODUCTION_PROJECTS: readonly ProductionProject[] = [
	{
		id: "seguro-light",
		title: "Seguro Light.",
		shortSummary: "Plataforma de cotação SUSEP com envio direto ao WhatsApp.",
		contextTag: "Corretora de seguros · Credenciada SUSEP",
		imageSrc: "/projects/seguro-light.png",
		imageAlt: "Plataforma de cotação Seguro Light",
		liveUrl: "https://www.segurolight.com.br",
		repoUrl: "https://github.com/Matheusmdr/seguro-light",
		challenge:
			"Transformar visitas em pedidos de cotação qualificados sem formulários longos que fazem o usuário abandonar o fluxo.",
		delivery:
			"Construção da plataforma web em Laravel, Inertia.js, React e TypeScript com captura validada em Zod, transições em Motion e envio direto para atendimento.",
		stack: [
			"TypeScript",
			"React",
			"Inertia.js",
			"Laravel",
			"Motion",
			"Tailwind CSS",
			"Zod",
		],
		accentLabel: "segurolight.com.br",
		programmingLanguage: ["TypeScript", "PHP"],
	},
	{
		id: "irpp",
		title: "IRPP.",
		shortSummary: "Portal institucional e exames do IRPP em Pres. Prudente.",
		contextTag: "Diagnóstico por imagem · Presidente Prudente, SP",
		imageSrc: "/projects/irpp.png",
		imageAlt:
			"Portal institucional do Instituto de Radiologia de Presidente Prudente",
		liveUrl: "https://www.irpp.com.br",
		challenge:
			"Modernizar a presença digital de um instituto com mais de 55 anos, organizando exames, cinco unidades regionais e painel administrativo.",
		delivery:
			"Desenvolvimento completo em Laravel, Inertia.js, React e TypeScript com gestão editorial de notícias e unidades e acesso rápido a resultados de exames.",
		stack: ["TypeScript", "React", "Inertia.js", "Laravel", "Tailwind CSS"],
		accentLabel: "irpp.com.br",
		programmingLanguage: ["TypeScript", "PHP"],
	},
	{
		id: "vida-radiologia",
		title: "Vida Radiologia.",
		shortSummary: "Site e gestão de exames da Vida Radiologia em Osvaldo Cruz.",
		contextTag: "Radiologia e diagnóstico · Osvaldo Cruz, SP",
		imageSrc: "/projects/vida-radiologia.png",
		imageAlt: "Site institucional da Clínica Vida Radiologia",
		liveUrl: "https://www.clinicavidaradiologia.com.br",
		repoUrl: "https://github.com/Matheusmdr/vida-radiologia",
		challenge:
			"Estruturar páginas de exames, corpo clínico, convênios e unidades regionais com autonomia de atualização pela equipe.",
		delivery:
			"Aplicação web em Laravel, Inertia.js, React e TypeScript fiel ao layout do Figma, com painel administrativo para banners, exames, unidades e corpo clínico.",
		stack: ["TypeScript", "React", "Inertia.js", "Laravel", "Tailwind CSS"],
		accentLabel: "clinicavidaradiologia.com.br",
		programmingLanguage: ["TypeScript", "JavaScript", "PHP"],
	},
	{
		id: "petroplus",
		title: "Petroplus.",
		shortSummary:
			"Site multilíngue para indústria automotiva e catálogo técnico.",
		contextTag: "Indústria automotiva · Catálogo multilíngue",
		imageSrc: "/projects/petroplus.png",
		imageAlt: "Site corporativo multilíngue Petroplus",
		liveUrl: "https://petroplus.com.br",
		repoUrl: "https://github.com/Matheusmdr/petroplus",
		challenge:
			"Organizar linhas técnicas de produtos químicos e automotivos para distribuidores e parceiros em múltiplos idiomas.",
		delivery:
			"Portal corporativo multilíngue em Laravel, Inertia.js, React e TypeScript com catálogo por marcas, gestão editorial própria e interface responsiva.",
		stack: [
			"TypeScript",
			"React",
			"Inertia.js",
			"Laravel",
			"Framer Motion",
			"Tailwind CSS",
		],
		accentLabel: "petroplus.com.br",
		programmingLanguage: ["TypeScript", "PHP"],
	},
	{
		id: "otologic",
		title: "Clínica Otologic.",
		shortSummary: "Site institucional e agendamento para clínica médica em SP.",
		contextTag: "Saúde e clínicas · Presidente Prudente, SP",
		imageSrc: "/projects/otologic.png",
		imageAlt: "Site e agendamento Clínica Otologic",
		liveUrl: "https://otologic.com.br",
		repoUrl: "https://github.com/Matheusmdr/otologic",
		challenge:
			"Apresentar corpo clínico, exames auditivos e especialidades médicas com navegação leve e agendamento acessível no celular.",
		delivery:
			"Aplicação em React, Laravel, Tailwind CSS e Radix UI com páginas estruturadas para busca local, validação com Zod e fluxo direto de agendamento.",
		stack: [
			"React",
			"Laravel",
			"Tailwind CSS",
			"Radix UI",
			"Embla Carousel",
			"Zod",
		],
		accentLabel: "otologic.com.br",
		programmingLanguage: ["JavaScript", "PHP"],
	},
	{
		id: "vo-jorge",
		title: "Farinheira Vô Jorge.",
		shortSummary: "Portal exportador multilíngue com catálogo e certificações.",
		contextTag: "Indústria alimentícia e exportação · i18n",
		imageSrc: "/projects/vo-jorge.png",
		imageAlt: "Portal exportador Farinheira Vô Jorge",
		liveUrl: "https://www.farinheiravojorge.com.br",
		repoUrl: "https://github.com/Matheusmdr/vo-jorge",
		challenge:
			"Comunicar credibilidade industrial e certificações de qualidade para compradores no Brasil e no exterior em múltiplos idiomas.",
		delivery:
			"Desenvolvimento completo em Laravel, Inertia.js, React e TypeScript com camada i18n, vitrine técnica de produtos e canal direto de exportação.",
		stack: [
			"TypeScript",
			"React",
			"Inertia.js",
			"Laravel",
			"i18n",
			"Tailwind CSS",
		],
		accentLabel: "farinheiravojorge.com.br",
		programmingLanguage: ["TypeScript", "PHP"],
	},
];

export interface ExtraGithubProject {
	name: string;
	category: string;
	summary: string;
	repoUrl: string;
	liveUrl?: string;
}

export const EXTRA_GITHUB_PROJECTS: readonly ExtraGithubProject[] = [
	{
		name: "Educaba",
		category: "Sistema web clínico",
		summary:
			"Interface web em Next.js e TypeScript para gerenciar pacientes, programas ABA e registros clínicos.",
		repoUrl: "https://github.com/Matheusmdr/educaba-frontend",
		liveUrl: "https://educaba-frontend.vercel.app",
	},
	{
		name: "T2R",
		category: "Design + Código",
		summary:
			"Design de interface no Figma e desenvolvimento completo em Laravel, Inertia.js, React, TypeScript e MySQL.",
		repoUrl: "https://github.com/Matheusmdr/t2r-website",
	},
	{
		name: "CandiFill",
		category: "Extensão TypeScript",
		summary:
			"Extensão de navegador para preenchimento estruturado de formulários com armazenamento local e revisão.",
		repoUrl: "https://github.com/Matheusmdr/CandiFill",
	},
];

export type LogoWallId =
	| "seguro-light"
	| "irpp"
	| "vida"
	| "petroplus"
	| "otologic"
	| "vo-jorge"
	| "educaba"
	| "t2r"
	| "nextjs"
	| "laravel"
	| "typescript"
	| "openai";

export interface LogoWallEntry {
	id: LogoWallId;
	label: string;
}

export const LOGO_WALL_ITEMS: readonly LogoWallEntry[] = [
	{ id: "seguro-light", label: "Seguro Light" },
	{ id: "irpp", label: "IRPP" },
	{ id: "vida", label: "Vida Radiologia" },
	{ id: "petroplus", label: "Petroplus" },
	{ id: "otologic", label: "Otologic" },
	{ id: "vo-jorge", label: "Vô Jorge" },
	{ id: "educaba", label: "Educaba" },
	{ id: "t2r", label: "T2R" },
	{ id: "nextjs", label: "Next.js" },
	{ id: "laravel", label: "Laravel" },
	{ id: "typescript", label: "TypeScript" },
	{ id: "openai", label: "OpenAI" },
];

export type RadialMarqueeItem =
	| {
			id: string;
			kind: "image";
			title: string;
			caption: string;
			imageSrc: string;
			imageAlt: string;
			href: string;
	  }
	| {
			id: string;
			kind: "stat";
			value: string;
			title: string;
			caption: string;
			tone: "dark" | "accent" | "light";
	  };

export const RADIAL_MARQUEE_ITEMS: readonly RadialMarqueeItem[] = [
	{
		id: "rad-irpp",
		kind: "image",
		title: "IRPP.",
		caption: "Laravel, Inertia.js e React · Prudente",
		imageSrc: "/projects/irpp.png",
		imageAlt: "Portal institucional do IRPP",
		href: "https://www.irpp.com.br",
	},
	{
		id: "rad-fuel",
		kind: "stat",
		value: "2021",
		title: "Agência Fuel.",
		caption: "Liderança técnica em entregas web desde junho de 2021.",
		tone: "dark",
	},
	{
		id: "rad-seguro-light",
		kind: "image",
		title: "Seguro Light.",
		caption: "Captura validada SUSEP",
		imageSrc: "/projects/seguro-light.png",
		imageAlt: "Plataforma de cotação Seguro Light",
		href: "https://www.segurolight.com.br",
	},
	{
		id: "rad-educaba",
		kind: "stat",
		value: "0",
		title: "Zero planilhas.",
		caption: "Educaba: pacientes, programas ABA e registros em sistema web.",
		tone: "light",
	},
	{
		id: "rad-vida",
		kind: "image",
		title: "Vida Radiologia.",
		caption: "Site e gestão · Osvaldo Cruz/SP",
		imageSrc: "/projects/vida-radiologia.png",
		imageAlt: "Site institucional da Clínica Vida Radiologia",
		href: "https://www.clinicavidaradiologia.com.br",
	},
	{
		id: "rad-yup",
		kind: "stat",
		value: "SaaS",
		title: "Yup.ai / Yup.chat.",
		caption: "Front-end multi-tenant, WebSockets, FastAPI e Vue 3.",
		tone: "accent",
	},
	{
		id: "rad-petroplus",
		kind: "image",
		title: "Petroplus.",
		caption: "Catálogo industrial multilíngue",
		imageSrc: "/projects/petroplus.png",
		imageAlt: "Site corporativo multilíngue Petroplus",
		href: "https://petroplus.com.br",
	},
	{
		id: "rad-unesp",
		kind: "stat",
		value: "XAI",
		title: "UNESP · PIBIC.",
		caption: "Ciência da Computação e pesquisa em IA Explicável.",
		tone: "dark",
	},
	{
		id: "rad-vo-jorge",
		kind: "image",
		title: "Farinheira Vô Jorge.",
		caption: "Vitrine B2B para exportação",
		imageSrc: "/projects/vo-jorge.png",
		imageAlt: "Portal exportador Farinheira Vô Jorge",
		href: "https://www.farinheiravojorge.com.br",
	},
];

export interface FactualMetric {
	value: string;
	label: string;
}

export const FACTUAL_METRICS: readonly FactualMetric[] = [
	{
		value: "5+ anos",
		label: "Construindo interfaces, sistemas web e APIs em produção.",
	},
	{
		value: "Jun 2021–Atual",
		label: "Desenvolvedor Full Stack na Agência Fuel (Pres. Prudente, SP).",
	},
	{
		value: "Dez 2024–Nov 2025",
		label: "Desenvolvedor Front-end na Yup.ai em SaaS multi-tenant com IA.",
	},
	{
		value: "Jun 2023–Atual",
		label: "Projetos independentes ponta a ponta do Figma ao deploy.",
	},
	{
		value: "UNESP",
		label: "Bacharel em Ciência da Computação e pesquisa PIBIC em XAI.",
	},
];

export interface MethodStep {
	number: string;
	title: string;
	description: string;
}

export const METHOD_STEPS: readonly MethodStep[] = [
	{
		number: "01",
		title: "Agência Fuel · Jun 2021–Atual.",
		description:
			"Responsável pelas entregas web da agência em Next.js, Laravel, Inertia.js, WordPress e Magento 2, incluindo plataforma multi-tenant de gestão de mídias com PostgreSQL e Cloudflare R2.",
	},
	{
		number: "02",
		title: "Yup.ai / Yup.chat · Dez 2024–Nov 2025.",
		description:
			"Atuação no front-end de plataforma SaaS multi-tenant com Next.js, TypeScript, React Query, Zustand e WebSockets, além de migração para Vue 3 e contribuições em Python/FastAPI.",
	},
	{
		number: "03",
		title: "Freelancer · Jun 2023–Atual.",
		description:
			"Levantamento de requisitos, design no Figma e entrega completa de aplicações como Seguro Light, Vida Radiologia, T2R e o sistema web Educaba.",
	},
];

export interface SolutionCardItem {
	number: string;
	title: string;
	summary: string;
	deliverables: readonly string[];
	stackTags: readonly string[];
	needOption: LeadPrimaryNeed;
}

export const SOLUTION_CARDS: readonly SolutionCardItem[] = [
	{
		number: "01",
		title: "Front-end & Design Systems.",
		summary:
			"Interfaces responsivas, acessíveis e fiéis ao Figma em React, Next.js, TypeScript e Vue 3 com atenção a estado e performance.",
		deliverables: [
			"Next.js App Router, React, TypeScript, React Query e Zustand",
			"Componentes reutilizáveis com Tailwind CSS, Radix UI e shadcn/ui",
			"Dashboards analíticos, formulários validados com Zod e animações fluidas",
		],
		stackTags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
		needOption: "Site, landing page ou sistema web",
	},
	{
		number: "02",
		title: "Back-end, APIs & Tempo Real.",
		summary:
			"Arquitetura servidor e banco de dados em Laravel, Node.js e Python com contratos tipados e streaming via WebSockets.",
		deliverables: [
			"Aplicações Laravel + Inertia.js com painéis administrativos próprios",
			"APIs REST, tRPC, webhooks autenticados e integração com WebSockets",
			"Modelagem e consultas em PostgreSQL e MySQL com Prisma, Drizzle ou SQLAlchemy",
		],
		stackTags: ["Laravel", "Inertia.js", "Node.js", "WebSockets"],
		needOption: "Integração entre sistemas, CRM ou ERP",
	},
	{
		number: "03",
		title: "Plataformas SaaS & IA Aplicada.",
		summary:
			"Construção de fluxos multi-tenant, streaming de respostas, classificação de mídia e orquestração de serviços externos.",
		deliverables: [
			"Interfaces para configuração de fluxos automatizados e integrações",
			"Serviços com OpenAI API, CrewAI e FastAPI conectados a bancos relacionais",
			"Storage de objetos compatível com S3 (Cloudflare R2, MinIO e Supabase)",
		],
		stackTags: ["OpenAI API", "FastAPI", "CrewAI", "Cloudflare R2"],
		needOption: "Agente de IA no WhatsApp ou automação de Instagram",
	},
	{
		number: "04",
		title: "Infra, SEO Técnico & Entrega.",
		summary:
			"Deploy em produção, internacionalização (i18n), Docker, Git e estruturação semântica para Core Web Vitals e buscadores.",
		deliverables: [
			"Internacionalização (i18n), HTML semântico, Schema.org e sitemaps",
			"Ambientes containerizados com Docker e pipelines de deploy automatizado",
			"Código legível, tipado e sustentável para evolução em equipe",
		],
		stackTags: ["Docker", "PostgreSQL", "i18n", "Core Web Vitals"],
		needOption: "SEO técnico e visibilidade em buscadores/IAs",
	},
];

export interface ArchitectureScenario {
	id: string;
	tabLabel: string;
	headline: string;
	summary: string;
	nodes: readonly {
		step: string;
		label: string;
		detail: string;
	}[];
	outcome: string;
}

export const ARCHITECTURE_SCENARIOS: readonly ArchitectureScenario[] = [
	{
		id: "frontend-arch",
		tabLabel: "Next.js & TypeScript",
		headline: "Arquitetura tipada ponta a ponta com foco em resposta rápida.",
		summary:
			"Estruturação de aplicações com App Router, estado previsível, validação em Zod e renderização otimizada para dispositivos móveis.",
		nodes: [
			{
				step: "01",
				label: "Interface & Estado",
				detail: "React, TypeScript, Zustand e React Query",
			},
			{
				step: "02",
				label: "Contratos & Validação",
				detail: "tRPC, Zod e tipagem compartilhada no monorepo",
			},
			{
				step: "03",
				label: "Dados & Deploy",
				detail: "PostgreSQL, Drizzle ORM e entrega contínua",
			},
		],
		outcome:
			"Base modular pronta para crescer em equipe sem dívida técnica de protótipo.",
	},
	{
		id: "laravel-inertia",
		tabLabel: "Laravel + Inertia + React",
		headline: "Produtividade no back-end com experiência SPA no navegador.",
		summary:
			"Stack utilizada em portais comerciais e institucionais como Seguro Light, IRPP, Vida Radiologia, Petroplus e Vô Jorge.",
		nodes: [
			{
				step: "01",
				label: "Rotas & Regras PHP",
				detail: "Laravel com autenticação, mídia e painel admin",
			},
			{
				step: "02",
				label: "Ponte Inertia.js",
				detail: "Navegação fluida sem duplicar camada REST",
			},
			{
				step: "03",
				label: "UI React + Tailwind",
				detail: "Componentes acessíveis com Radix UI e i18n",
			},
		],
		outcome:
			"Entrega rápida com autonomia editorial completa para a equipe do projeto.",
	},
	{
		id: "saas-realtime",
		tabLabel: "SaaS, Tempo Real & IA",
		headline: "Fluxos assíncronos, WebSockets e armazenamento em nuvem.",
		summary:
			"Experiência na construção de interfaces multi-tenant conectadas a streaming em tempo real, FastAPI e object storage compatível com S3.",
		nodes: [
			{
				step: "01",
				label: "Eventos em Tempo Real",
				detail: "Conexões WebSocket e feedback imediato na UI",
			},
			{
				step: "02",
				label: "Serviços Python / Node",
				detail: "FastAPI, SQLAlchemy e integração com APIs de IA",
			},
			{
				step: "03",
				label: "Storage S3 / R2",
				detail: "Upload seguro e gestão escalável de ativos",
			},
		],
		outcome:
			"Experiência responsiva mesmo em operações complexas e assíncronas.",
	},
];

export interface FaqItem {
	id: string;
	question: string;
	answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
	{
		id: "stack-principal",
		question: "Qual é a sua stack principal de trabalho hoje?",
		answer:
			"No dia a dia trabalho principalmente com React, Next.js, TypeScript, Tailwind CSS, Laravel, Inertia.js, Node.js, PostgreSQL e MySQL, além de experiências recentes com Vue 3, Python/FastAPI, WebSockets, Docker e armazenamento S3/Cloudflare R2.",
	},
	{
		id: "trajetoria-formacao",
		question: "Qual é a sua formação e experiência profissional?",
		answer:
			"Sou bacharel em Ciência da Computação pela UNESP de Presidente Prudente (2019–2023), onde também fui pesquisador PIBIC em Inteligência Artificial Explicável (XAI). Tenho 5+ anos de atuação em produção na Agência Fuel (Jun 2021–Atual), projetos como Freelancer (Jun 2023–Atual) e passagem como Desenvolvedor Front-end na Yup.ai (Dez 2024–Nov 2025).",
	},
	{
		id: "codigo-aberto",
		question: "Onde posso conferir os projetos publicados e repositórios?",
		answer:
			"Os principais sites em operação estão listados na vitrine acima com link direto ao vivo e acesso aos repositórios públicos em github.com/Matheusmdr, incluindo Seguro Light, Vida Radiologia, Petroplus, Clínica Otologic, Farinheira Vô Jorge, Educaba, T2R e CandiFill.",
	},
	{
		id: "atuacao-equipe",
		question: "Como você costuma atuar em times de produto ou projetos?",
		answer:
			"Atuo confortavelmente tanto em times multidisciplinares — traduzindo layouts do Figma, revisando código e integrando APIs em tempo real — quanto liderando entregas ponta a ponta da arquitetura ao deploy.",
	},
	{
		id: "disponibilidade",
		question:
			"Como entrar em contato para vagas, projetos ou conversas técnicas?",
		answer:
			"Você pode enviar uma mensagem diretamente pelo formulário abaixo, pelo e-mail matheus.m.rocha@unesp.br ou pelo LinkedIn. Respondo pessoalmente em até 1 dia útil.",
	},
];
