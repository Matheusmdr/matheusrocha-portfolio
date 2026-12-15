const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";
const normalizedWhatsapp = rawWhatsapp.replace(/\D/g, "");

export const SITE_CONFIG = {
	name: "Matheus Rocha",
	legalName: "Matheus Magalhães da Rocha",
	tagline:
		"Desenvolvedor Full Stack · React, Next.js, TypeScript, Laravel & Python",
	url: "https://matheusrocha-portfolio.vercel.app",
	locale: "pt_BR",
	language: "pt-BR",
	city: "Presidente Prudente",
	region: "SP",
	country: "BR",
	email: "matheus.m.rocha@unesp.br",
	fallbackEmail: "contato@matheusrocha.dev.br",
	whatsappNumber: normalizedWhatsapp || null,
	whatsappHref: normalizedWhatsapp
		? `https://wa.me/${normalizedWhatsapp}?text=${encodeURIComponent("Olá Matheus, vi seu portfólio e gostaria de conversar.")}`
		: null,
	github: "https://github.com/Matheusmdr",
	linkedin: "https://linkedin.com/in/matheus-magalhães-da-rocha",
} as const;
