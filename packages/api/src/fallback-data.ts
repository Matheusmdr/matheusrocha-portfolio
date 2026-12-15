import type {
	CaseStudy,
	LeadRequest,
	MediaAsset,
	Service,
} from "@site-servicos/db";

const BASE_TIMESTAMP = new Date("2026-12-15T00:00:00.000Z");

export const FALLBACK_SERVICES: Service[] = [
	{
		id: "00000000-0000-4000-8000-000000000101",
		slug: "sites-landing-pages-sistemas-web",
		pillar: "web-systems",
		title: "Sites, Landing Pages & Sistemas Web",
		headline:
			"Aplicações rápidas e páginas de conversão com arquitetura moderna.",
		shortDescription:
			"Desenvolvimento sob medida com Next.js, TypeScript e PostgreSQL para captar leads, estruturar ofertas e sustentar operações reais.",
		fullDescription:
			"Construção de sites institucionais, landing pages de alta conversão e sistemas web sob medida com foco em velocidade de carregamento, clareza de oferta, tipagem ponta a ponta e facilidade de manutenção.",
		deliverables: [
			"Arquitetura Next.js App Router com TypeScript e validação ponta a ponta",
			"Páginas responsivas, acessíveis e preparadas para Core Web Vitals",
			"Formulários de diagnóstico/captação integrados a banco e notificações",
			"Painéis administrativos ou áreas autenticadas quando o escopo exigir",
		],
		idealFor: [
			"Empresas e especialistas que precisam reposicionar sua presença digital",
			"Operações que superaram templates genéricos e precisam de sistema próprio",
			"Ofertas B2B que exigem página rápida e captação estruturada",
		],
		stackTags: ["Next.js", "React", "TypeScript", "tRPC", "PostgreSQL"],
		timelineEstimate: "2 a 5 semanas (conforme escopo)",
		ctaLabel: "Solicitar diagnóstico web",
		sortOrder: 1,
		isFeatured: true,
		isPublished: true,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000102",
		slug: "agentes-ia-whatsapp",
		pillar: "whatsapp-ai",
		title: "Agentes de IA no WhatsApp",
		headline:
			"Triagem inteligente, atendimento 24/7 e qualificação com handoff humano.",
		shortDescription:
			"Agentes conversacionais no WhatsApp com regras de negócio, consulta a base factual e encaminhamento estruturado para o time comercial.",
		fullDescription:
			"Desenho e implementação de agentes de IA no WhatsApp para qualificar contatos, responder dúvidas frequentes com base em documentos reais da empresa e encaminhar oportunidades prontas para atendimento humano.",
		deliverables: [
			"Fluxo de qualificação e triagem no WhatsApp com transferência para humano",
			"Base de conhecimento controlada para evitar respostas inventadas",
			"Registro estruturado de atendimentos e leads no CRM ou banco de dados",
			"Logs e fallback seguro quando o contexto exigir validação humana",
		],
		idealFor: [
			"Negócios com alto volume de mensagens repetitivas no WhatsApp",
			"Equipes comerciais que perdem tempo filtrando contatos desqualificados",
			"Operações que precisam responder rápido fora do horário comercial",
		],
		stackTags: ["WhatsApp API", "Agentes de IA", "Webhooks", "TypeScript"],
		timelineEstimate: "2 a 4 semanas",
		ctaLabel: "Mapear agente no WhatsApp",
		sortOrder: 2,
		isFeatured: true,
		isPublished: true,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000103",
		slug: "automacao-instagram-workflows",
		pillar: "instagram-workflows",
		title: "Automação de Instagram & Workflows",
		headline:
			"Fluxos automatizados de mensagens, captação e rotinas operacionais.",
		shortDescription:
			"Automações para Instagram DM/comentários e orquestração de workflows internos para responder leads e eliminar tarefas repetitivas.",
		fullDescription:
			"Construção de automações conectando interações no Instagram, formulários e ferramentas internas em fluxos previsíveis, com registro automático de dados e regras claras de disparo.",
		deliverables: [
			"Automações de resposta e qualificação em Instagram DM e comentários",
			"Orquestração de workflows entre formulários, e-mail, WhatsApp e banco",
			"Tratamento de erros, retries e alertas para falhas de execução",
			"Documentação dos gatilhos e regras para autonomia da equipe",
		],
		idealFor: [
			"Perfis comerciais que recebem demandas recorrentes via Instagram",
			"Operações com processos manuais entre captura e atendimento",
			"Equipes enxutas que precisam ganhar escala operacional sem perder controle",
		],
		stackTags: ["Instagram API", "Workflows", "Webhooks", "Node / Bun"],
		timelineEstimate: "1 a 3 semanas",
		ctaLabel: "Estruturar automações",
		sortOrder: 3,
		isFeatured: true,
		isPublished: true,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000104",
		slug: "integracoes-apis-crm-erp",
		pillar: "integrations-api",
		title: "Integrações de APIs, CRM & ERP",
		headline: "Seus sistemas conversando em tempo real, sem planilhas manuais.",
		shortDescription:
			"Conectores confiáveis entre site, CRM, ERP, gateways e ferramentas internas via APIs REST, GraphQL, tRPC e webhooks.",
		fullDescription:
			"Implementação de integrações sob medida para unificar dados de clientes, pedidos, agendamentos e faturamento entre plataformas distintas, com tratamento de falhas, reprocessamento e rastreabilidade.",
		deliverables: [
			"Mapeamento de contratos de dados entre APIs, CRM e ERP",
			"Webhooks autenticados, filas de processamento e logs de auditoria",
			"Sincronização automática de leads, contratos ou status financeiros",
			"Documentação técnica clara para evolução futura da operação",
		],
		idealFor: [
			"Equipes que copiam e colam dados entre sistemas todos os dias",
			"Empresas usando ferramentas desconectadas sem API nativa pronta",
			"Operações que precisam de confiabilidade antes de escalar volume",
		],
		stackTags: ["REST / GraphQL", "Webhooks", "Node / Bun", "PostgreSQL"],
		timelineEstimate: "1 a 4 semanas",
		ctaLabel: "Diagnosticar integrações",
		sortOrder: 4,
		isFeatured: true,
		isPublished: true,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000105",
		slug: "seo-tecnico-e-geo",
		pillar: "seo-geo",
		title: "SEO Técnico & GEO",
		headline:
			"Base técnica sólida para buscadores e respostas de IA (em evolução contínua).",
		shortDescription:
			"Estruturação semântica, dados estruturados (Schema.org), performance e clareza editorial para indexação orgânica e mecanismos generativos.",
		fullDescription:
			"Aplicação de fundamentos técnicos de SEO e GEO (Generative Engine Optimization): hierarquia HTML limpa, metadados completos, JSON-LD factual, sitemap, velocidade e organização de páginas de serviço para facilitar leitura por Google e LLMs, sem promessas irreais de ranking garantido.",
		deliverables: [
			"Auditoria e correção de estrutura HTML, headings, canonical e sitemaps",
			"Implementação de Schema.org / JSON-LD coerente com a oferta real",
			"Páginas de serviço estruturadas para perguntas reais do comprador",
			"Checklist técnico contínuo para evolução orgânica sem atalhos arriscados",
		],
		idealFor: [
			"Sites modernos com visual bom, mas mal indexados ou sem dados estruturados",
			"Empresas que querem construir presença orgânica sustentável no médio prazo",
			"Operações B2B que buscam clareza técnica para buscadores e assistentes de IA",
		],
		stackTags: ["Technical SEO", "Schema.org", "Core Web Vitals", "GEO"],
		timelineEstimate: "1 a 3 semanas (setup técnico inicial)",
		ctaLabel: "Avaliar base técnica",
		sortOrder: 5,
		isFeatured: true,
		isPublished: true,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
];

export type CaseStudyWithCover = CaseStudy & {
	coverMedia: MediaAsset | null;
};

export const FALLBACK_CASES: CaseStudyWithCover[] = [
	{
		id: "00000000-0000-4000-8000-000000000201",
		slug: "irpp",
		title: "IRPP.",
		subtitle:
			"Portal institucional e gestão editorial para o Instituto de Radiologia de Presidente Prudente.",
		serviceId: "00000000-0000-4000-8000-000000000101",
		pillar: "web-systems",
		clientSegment: "Saúde e Diagnóstico por Imagem",
		challenge:
			"Organizar exames, cinco unidades regionais, convênios e notícias em um portal rápido com autonomia editorial para a equipe.",
		solution:
			"Desenvolvimento completo em Laravel, Inertia.js, React e TypeScript com painel administrativo de conteúdos e atalhos para resultados e agendamento.",
		architectureSummary:
			"Frontend TypeScript + React integrado ao backend Laravel via Inertia.js e estilização em Tailwind CSS.",
		deliverables: [
			"Portal institucional com páginas de exames e cinco unidades",
			"Painel administrativo para notícias, banners e imagens",
			"Acesso direto a resultados de exames e agendamento",
		],
		stackTags: ["TypeScript", "React", "Inertia.js", "Laravel", "Tailwind CSS"],
		coverMediaId: "00000000-0000-4000-8000-000000000301",
		coverMedia: {
			id: "00000000-0000-4000-8000-000000000301",
			bucket: "site-assets",
			storagePath: "projects/irpp.png",
			publicUrl: "/projects/irpp.png",
			fileName: "irpp.png",
			mimeType: "image/png",
			sizeBytes: 3662080,
			kind: "case-cover",
			altText:
				"Portal institucional do Instituto de Radiologia de Presidente Prudente",
			visibility: "public",
			createdAt: BASE_TIMESTAMP,
		},
		galleryMediaIds: [],
		liveUrl: "https://www.irpp.com.br",
		repoUrl: null,
		isFeatured: true,
		isPublished: true,
		sortOrder: 1,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000206",
		slug: "vida-radiologia",
		title: "Vida Radiologia.",
		subtitle:
			"Site institucional e painel administrativo de exames da Clínica Vida Radiologia em Osvaldo Cruz/SP.",
		serviceId: "00000000-0000-4000-8000-000000000101",
		pillar: "web-systems",
		clientSegment: "Saúde e Diagnóstico por Imagem",
		challenge:
			"Estruturar páginas de exames, corpo clínico, convênios e unidades de Osvaldo Cruz e Novo Horizonte com gestão interna.",
		solution:
			"Aplicação web em Laravel, Inertia.js, React e TypeScript fiel ao layout no Figma com painel administrativo para banners e conteúdos.",
		architectureSummary:
			"Laravel + Inertia.js + React + TypeScript com painel administrativo e estilização responsiva em Tailwind CSS.",
		deliverables: [
			"Páginas de exames, corpo clínico, convênios e unidades",
			"Painel administrativo para banners e cadastros médicos",
			"Fluxo direto de agendamento e resultados de exames",
		],
		stackTags: ["TypeScript", "React", "Inertia.js", "Laravel", "Tailwind CSS"],
		coverMediaId: "00000000-0000-4000-8000-000000000306",
		coverMedia: {
			id: "00000000-0000-4000-8000-000000000306",
			bucket: "site-assets",
			storagePath: "projects/vida-radiologia.png",
			publicUrl: "/projects/vida-radiologia.png",
			fileName: "vida-radiologia.png",
			mimeType: "image/png",
			sizeBytes: 2159510,
			kind: "case-cover",
			altText: "Site institucional da Clínica Vida Radiologia",
			visibility: "public",
			createdAt: BASE_TIMESTAMP,
		},
		galleryMediaIds: [],
		liveUrl: "https://www.clinicavidaradiologia.com.br",
		repoUrl: "https://github.com/Matheusmdr/vida-radiologia",
		isFeatured: true,
		isPublished: true,
		sortOrder: 6,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000202",
		slug: "seguro-light",
		title: "Seguro Light.",
		subtitle:
			"Plataforma comercial de cotação para corretora credenciada SUSEP com formulário de captura e integração direta ao WhatsApp.",
		serviceId: "00000000-0000-4000-8000-000000000101",
		pillar: "web-systems",
		clientSegment: "Seguros e Serviços Financeiros",
		challenge:
			"Transformar visitas orgânicas e indicações em cotações qualificadas por modalidade de seguro sem formulários lentos.",
		solution:
			"Plataforma comercial rápida em React, TypeScript e Laravel com captura estruturada via Zod e direcionamento imediato para atendimento no WhatsApp.",
		architectureSummary:
			"SPA híbrida com Inertia.js sobre Laravel, animações com Motion e formulários validados em TypeScript.",
		deliverables: [
			"Páginas comerciais focadas em cotação",
			"Formulário validado por modalidade de seguro",
			"Integração direta com fluxo de atendimento no WhatsApp",
		],
		stackTags: [
			"TypeScript",
			"React",
			"Inertia.js",
			"Laravel",
			"Motion",
			"Tailwind CSS",
			"Zod",
		],
		coverMediaId: "00000000-0000-4000-8000-000000000302",
		coverMedia: {
			id: "00000000-0000-4000-8000-000000000302",
			bucket: "site-assets",
			storagePath: "projects/seguro-light.png",
			publicUrl: "/projects/seguro-light.png",
			fileName: "seguro-light.png",
			mimeType: "image/png",
			sizeBytes: 1522851,
			kind: "case-cover",
			altText: "Plataforma de cotação Seguro Light",
			visibility: "public",
			createdAt: BASE_TIMESTAMP,
		},
		galleryMediaIds: [],
		liveUrl: "https://www.segurolight.com.br",
		repoUrl: "https://github.com/Matheusmdr/seguro-light",
		isFeatured: true,
		isPublished: true,
		sortOrder: 2,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000203",
		slug: "petroplus",
		title: "Petroplus.",
		subtitle:
			"Site corporativo multilíngue para indústria química e automotiva, com catálogo de marcas, produtos e gestão editorial.",
		serviceId: "00000000-0000-4000-8000-000000000101",
		pillar: "web-systems",
		clientSegment: "Indústria Química e Automotiva",
		challenge:
			"Organizar catálogo técnico de marcas e linhas industriais em múltiplos idiomas mantendo autonomia de atualização editorial.",
		solution:
			"Site corporativo multilíngue em TypeScript, React e Laravel com catálogo estruturado e painel de gestão editorial.",
		architectureSummary:
			"Laravel + Inertia.js + React com suporte multilíngue, catálogo dinâmico e animações fluidas em Framer Motion.",
		deliverables: [
			"Catálogo corporativo multilíngue de marcas e produtos",
			"Gestão editorial para atualização interna de conteúdos",
			"Interface responsiva de alta performance",
		],
		stackTags: [
			"TypeScript",
			"React",
			"Inertia.js",
			"Laravel",
			"Framer Motion",
			"Tailwind CSS",
		],
		coverMediaId: "00000000-0000-4000-8000-000000000303",
		coverMedia: {
			id: "00000000-0000-4000-8000-000000000303",
			bucket: "site-assets",
			storagePath: "projects/petroplus.png",
			publicUrl: "/projects/petroplus.png",
			fileName: "petroplus.png",
			mimeType: "image/png",
			sizeBytes: 1073585,
			kind: "case-cover",
			altText: "Site corporativo multilíngue Petroplus",
			visibility: "public",
			createdAt: BASE_TIMESTAMP,
		},
		galleryMediaIds: [],
		liveUrl: "https://petroplus.com.br",
		repoUrl: "https://github.com/Matheusmdr/petroplus",
		isFeatured: true,
		isPublished: true,
		sortOrder: 3,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000204",
		slug: "otologic",
		title: "Otologic.",
		subtitle:
			"Site institucional e agendamento para clínica de otorrinolaringologia e audiologia em Presidente Prudente/SP.",
		serviceId: "00000000-0000-4000-8000-000000000101",
		pillar: "web-systems",
		clientSegment: "Saúde e Clínicas Médicas",
		challenge:
			"Facilitar a apresentação de especialidades médicas, exames audiológicos e o agendamento de consultas pelo celular.",
		solution:
			"Site institucional e fluxo de agendamento construídos em React, Laravel, Radix UI e validação Zod para atendimento ágil em Presidente Prudente/SP.",
		architectureSummary:
			"Frontend React com Radix UI e Embla Carousel integrado ao backend Laravel.",
		deliverables: [
			"Apresentação estruturada de especialidades, corpo clínico e exames",
			"Fluxo claro de solicitação de agendamento",
			"Otimização mobile e estrutura semântica local",
		],
		stackTags: ["React", "Laravel", "Tailwind CSS", "Radix UI", "Zod"],
		coverMediaId: "00000000-0000-4000-8000-000000000304",
		coverMedia: {
			id: "00000000-0000-4000-8000-000000000304",
			bucket: "site-assets",
			storagePath: "projects/otologic.png",
			publicUrl: "/projects/otologic.png",
			fileName: "otologic.png",
			mimeType: "image/png",
			sizeBytes: 2127402,
			kind: "case-cover",
			altText: "Site institucional da clínica Otologic",
			visibility: "public",
			createdAt: BASE_TIMESTAMP,
		},
		galleryMediaIds: [],
		liveUrl: "https://otologic.com.br",
		repoUrl: "https://github.com/Matheusmdr/otologic",
		isFeatured: true,
		isPublished: true,
		sortOrder: 4,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
	{
		id: "00000000-0000-4000-8000-000000000205",
		slug: "vo-jorge",
		title: "Vô Jorge.",
		subtitle:
			"Site institucional multilíngue para indústria alimentícia exportadora com catálogo de produtos e certificações.",
		serviceId: "00000000-0000-4000-8000-000000000101",
		pillar: "web-systems",
		clientSegment: "Indústria Alimentícia e Exportação",
		challenge:
			"Apresentar linha industrial de produtos, histórico da marca e certificações internacionais para compradores no Brasil e exterior.",
		solution:
			"Plataforma institucional multilíngue em TypeScript, React, Inertia.js e Laravel com catálogo e certificações.",
		architectureSummary:
			"Laravel + Inertia.js + TypeScript com camada i18n e estilização responsiva em Tailwind CSS.",
		deliverables: [
			"Catálogo de produtos alimentícios com especificações",
			"Suporte multilíngue (i18n) para mercados externos",
			"Páginas dedicadas a certificações e contato comercial",
		],
		stackTags: [
			"TypeScript",
			"React",
			"Inertia.js",
			"Laravel",
			"i18n",
			"Tailwind CSS",
		],
		coverMediaId: "00000000-0000-4000-8000-000000000305",
		coverMedia: {
			id: "00000000-0000-4000-8000-000000000305",
			bucket: "site-assets",
			storagePath: "projects/vo-jorge.png",
			publicUrl: "/projects/vo-jorge.png",
			fileName: "vo-jorge.png",
			mimeType: "image/png",
			sizeBytes: 1591355,
			kind: "case-cover",
			altText: "Site institucional multilíngue Vô Jorge",
			visibility: "public",
			createdAt: BASE_TIMESTAMP,
		},
		galleryMediaIds: [],
		liveUrl: "https://www.farinheiravojorge.com.br",
		repoUrl: "https://github.com/Matheusmdr/vo-jorge",
		isFeatured: true,
		isPublished: true,
		sortOrder: 5,
		createdAt: BASE_TIMESTAMP,
		updatedAt: BASE_TIMESTAMP,
	},
];

export const fallbackLeadStore: LeadRequest[] = [];
export const fallbackMediaStore: MediaAsset[] = [];
