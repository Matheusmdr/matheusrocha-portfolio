import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import "../index.css";
import { Footer } from "@/components/footer";
import Header from "@/components/header";
import Providers from "@/components/providers";
import { SITE_CONFIG } from "@/config/site";

const plusJakartaSans = Plus_Jakarta_Sans({
	variable: "--font-plus-jakarta",
	subsets: ["latin", "latin-ext"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
	weight: ["400", "500"],
	display: "swap",
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#0D0B0A",
};

export const metadata: Metadata = {
	metadataBase: new URL(SITE_CONFIG.url),
	title: {
		default: "Matheus Rocha | Desenvolvedor Full Stack",
		template: "%s | Matheus Rocha",
	},
	description:
		"Portfólio de Matheus Magalhães da Rocha: Desenvolvedor Full Stack com 5+ anos de experiência em React, Next.js, TypeScript, Laravel, Vue e Python.",
	authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.github }],
	creator: SITE_CONFIG.legalName,
	alternates: {
		canonical: "/",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-snippet": -1,
			"max-image-preview": "large",
			"max-video-preview": -1,
		},
	},
	openGraph: {
		type: "website",
		locale: SITE_CONFIG.locale,
		url: SITE_CONFIG.url,
		siteName: `${SITE_CONFIG.name} · Portfólio`,
		title: "Matheus Rocha | Desenvolvedor Full Stack",
		description:
			"Projetos em produção, arquitetura front-end e back-end com Next.js, React, TypeScript, Laravel e Python.",
	},
	twitter: {
		card: "summary_large_image",
		title: "Matheus Rocha | Desenvolvedor Full Stack",
		description:
			"Portfólio técnico com sistemas web em produção, experiências e repositórios públicos no GitHub.",
	},
	other: {
		"geo.region": "BR-SP",
		"geo.placename": "Presidente Prudente",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt-BR"
			suppressHydrationWarning
			className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
		>
			<body className="antialiased">
				<a
					href="#conteudo-principal"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#FF0090] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
				>
					Pular para o conteúdo
				</a>
				<Providers>
					<div className="flex min-h-svh flex-col">
						<Header />
						{children}
						<Footer />
					</div>
				</Providers>
			</body>
		</html>
	);
}
