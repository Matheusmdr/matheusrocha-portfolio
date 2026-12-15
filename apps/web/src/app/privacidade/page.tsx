import type { Metadata } from "next";
import Link from "next/link";

import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
	title: "Política de Privacidade",
	description:
		"Como os dados enviados pelo formulário de diagnóstico técnico são tratados e protegidos por Matheus Rocha.",
	alternates: {
		canonical: "/privacidade",
	},
};

export default function PrivacidadePage() {
	return (
		<main
			id="conteudo-principal"
			data-theme-section="light"
			className="mx-auto w-full max-w-3xl flex-1 bg-white px-[var(--page-margin)] pt-[calc(var(--header-height)+3.5rem)] pb-20 text-[#0D0B0A]"
		>
			<div className="mb-8">
				<Link
					href="/"
					className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#B80068] transition-opacity hover:underline hover:opacity-75"
				>
					Voltar para a página inicial
				</Link>
			</div>

			<h1 className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#0D0B0A] sm:text-5xl">
				Política de Privacidade.
			</h1>
			<p className="mt-4 text-base leading-relaxed text-[#525252]">
				Esta página explica de forma direta como são tratados os dados
				informados no formulário de diagnóstico técnico e na barra de contato
				rápido do site de {SITE_CONFIG.legalName}.
			</p>

			<div className="mt-10 space-y-8 border-t border-black/12 pt-8 text-base leading-relaxed text-[#525252]">
				<section className="space-y-3">
					<h2 className="font-display text-xl font-semibold text-[#0D0B0A]">
						Quais dados são coletados
					</h2>
					<p>
						Coletamos apenas as informações que você envia voluntariamente no
						formulário de diagnóstico ou contato rápido: nome, WhatsApp ou
						e-mail, empresa ou projeto (opcional), frente de interesse,
						descrição do cenário atual, endereço do site/Instagram (opcional) e
						eventual anexo de briefing enviado por você.
					</p>
				</section>

				<section className="space-y-3">
					<h2 className="font-display text-xl font-semibold text-[#0D0B0A]">
						Para que esses dados são usados
					</h2>
					<p>
						Seus dados são utilizados exclusivamente para analisar o cenário
						técnico descrito, preparar o retorno inicial do diagnóstico e manter
						a comunicação comercial solicitada por você. Não vendemos listas,
						não enviamos spam e não compartilhamos seus dados com terceiros para
						fins publicitários.
					</p>
				</section>

				<section className="space-y-3">
					<h2 className="font-display text-xl font-semibold text-[#0D0B0A]">
						Armazenamento, retenção e exclusão
					</h2>
					<p>
						Os registros ficam armazenados em infraestrutura com acesso restrito
						pelo tempo necessário para conduzir o atendimento ou eventual
						contratação. Você pode solicitar a atualização ou exclusão
						definitiva dos seus dados a qualquer momento enviando um e-mail para{" "}
						<a
							href={`mailto:${SITE_CONFIG.email}`}
							className="font-semibold text-[#B80068] hover:underline"
						>
							{SITE_CONFIG.email}
						</a>{" "}
						(ou para o endereço alternativo{" "}
						<a
							href={`mailto:${SITE_CONFIG.fallbackEmail}`}
							className="font-semibold text-[#B80068] hover:underline"
						>
							{SITE_CONFIG.fallbackEmail}
						</a>
						).
					</p>
				</section>
			</div>
		</main>
	);
}
