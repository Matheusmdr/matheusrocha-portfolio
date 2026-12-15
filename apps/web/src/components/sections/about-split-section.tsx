import { ArrowUpRight } from "lucide-react";

import { SITE_CONFIG } from "@/config/site";

export function AboutSplitSection() {
	return (
		<section
			id="sobre"
			data-theme-section="light"
			className="bg-white px-[var(--page-margin)] pb-[var(--section-gap-xl)] text-[#0D0B0A]"
		>
			<div className="border-t border-black/12 pt-14 pb-16 lg:pt-20 lg:pb-24">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
					<div className="lg:col-span-5">
						<h2 className="type-card-title text-[#0D0B0A]">Sobre mim.</h2>
						<p className="mt-3 text-sm font-medium text-[#525252]">
							Presidente Prudente, SP · Disponível para remoto e híbrido
						</p>
					</div>

					<div className="lg:col-span-7">
						<p className="max-w-[60ch] text-base leading-relaxed text-[#0D0B0A] sm:text-lg lg:text-xl">
							Sou Matheus Magalhães da Rocha, desenvolvedor Full Stack com foco
							em Front-end e 5 anos de experiência em produtos web com React,
							Next.js, TypeScript, Laravel e Vue 3. Bacharel em Ciência da
							Computação pela UNESP, onde fui pesquisador PIBIC em IA Explicável
							(XAI), atuo na Agência Fuel desde junho de 2021, atuei na
							plataforma SaaS multi-tenant Yup.ai (Dez 2024–Nov 2025) e
							desenvolvo aplicações ponta a ponta como Freelancer desde 2023.
						</p>

						<div className="mt-6 flex flex-wrap items-center gap-6">
							<a
								href={SITE_CONFIG.github}
								target="_blank"
								rel="me noopener noreferrer"
								className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#0D0B0A] underline decoration-[#FF0090] decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
							>
								GitHub (@Matheusmdr).
							</a>
							<a
								href={SITE_CONFIG.linkedin}
								target="_blank"
								rel="me noopener noreferrer"
								className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#0D0B0A] underline decoration-[#FF0090] decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
							>
								LinkedIn.
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-[var(--grid-gutter)] md:grid-cols-2">
				<a
					href="/#projetos"
					data-cursor-marquee-text="Explorar ·"
					className="group flex min-h-[340px] flex-col justify-between rounded-[16px] bg-[#F7F7F7] p-8 text-[#0D0B0A] transition-colors duration-300 hover:bg-[#EFEFED] sm:p-10 lg:aspect-[5/4] lg:p-14"
				>
					<div>
						<p className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#0D0B0A] sm:text-5xl lg:text-6xl">
							Projetos.
						</p>
						<h3 className="mt-4 max-w-[20ch] text-xl font-semibold tracking-[-0.02em] text-[#0D0B0A] sm:text-2xl lg:text-3xl">
							Ver sites e sistemas no ar.
						</h3>
						<p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-[#525252] sm:text-base">
							IRPP, Vida Radiologia, Seguro Light, Petroplus, Otologic e Vô
							Jorge.
						</p>
					</div>

					<div className="mt-8 flex items-center justify-between gap-4">
						<span className="text-sm font-semibold text-[#0D0B0A]">
							Explorar projetos
						</span>
						<span className="inline-flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#0D0B0A] text-white transition-transform duration-300 group-hover:scale-105">
							<ArrowUpRight aria-hidden="true" className="h-6 w-6" />
						</span>
					</div>
				</a>

				<a
					href="/#diagnostico"
					data-cursor-marquee-text="Conversar ·"
					data-cursor-tone="dark"
					className="group flex min-h-[340px] flex-col justify-between rounded-[16px] bg-[#0D0B0A] p-8 text-white transition-colors duration-300 hover:bg-[#171311] sm:p-10 lg:aspect-[5/4] lg:p-14"
				>
					<div>
						<p className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#FF0090] sm:text-5xl lg:text-6xl">
							Contato.
						</p>
						<h3 className="mt-4 max-w-[20ch] text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl lg:text-3xl">
							Vamos conversar sobre produto ou vaga?
						</h3>
						<p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-white/70 sm:text-base">
							Disponibilidade imediata para times de produto, vagas ou projetos
							técnicos.
						</p>
					</div>

					<div className="mt-8 flex items-center justify-between gap-4">
						<span className="text-sm font-semibold text-white">
							Enviar mensagem
						</span>
						<span className="inline-flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#FF0090] text-white transition-transform duration-300 group-hover:scale-105">
							<ArrowUpRight aria-hidden="true" className="h-6 w-6" />
						</span>
					</div>
				</a>
			</div>
		</section>
	);
}
