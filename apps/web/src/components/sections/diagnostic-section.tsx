import { SITE_CONFIG } from "@/config/site";

import { CopyEmailButton } from "./copy-email-button";
import { DiagnosticForm } from "./diagnostic-form";

export function DiagnosticSection() {
	return (
		<section
			id="diagnostico"
			data-theme-section="light"
			className="bg-white px-[var(--page-margin)] pb-[var(--section-gap-xl)] text-[#0D0B0A]"
		>
			<div className="grid grid-cols-1 gap-10 border-t border-black/12 pt-14 lg:grid-cols-12 lg:gap-12 lg:pt-20">
				<div className="flex flex-col justify-between lg:col-span-5">
					<div>
						<h2 className="type-display-l text-[#0D0B0A]">Contato.</h2>
						<p className="mt-5 max-w-[38ch] text-base leading-relaxed text-[#525252] sm:text-lg">
							Quer conversar sobre uma oportunidade, produto ou parceria
							técnica? Respondo em até 1 dia útil.
						</p>

						{SITE_CONFIG.whatsappHref ? (
							<div className="mt-7">
								<a
									href={SITE_CONFIG.whatsappHref}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0D0B0A] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#0D0B0A]/85"
								>
									Chamar no WhatsApp
								</a>
							</div>
						) : null}
					</div>

					<div className="mt-10 space-y-3 border-t border-black/12 pt-6 lg:mt-16">
						<p className="text-xs font-semibold text-[#525252]">
							Contato direto por e-mail
						</p>
						<div className="flex flex-wrap items-center gap-3">
							<a
								href={`mailto:${SITE_CONFIG.email}`}
								className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#0D0B0A] underline decoration-[#FF0090] decoration-2 underline-offset-4 hover:opacity-75"
							>
								{SITE_CONFIG.email}
							</a>
							<CopyEmailButton email={SITE_CONFIG.email} />
						</div>
						<p className="flex flex-wrap items-center gap-1 text-xs text-[#525252]">
							<span>Alternativo:</span>
							<a
								href={`mailto:${SITE_CONFIG.fallbackEmail}`}
								className="inline-flex min-h-[44px] items-center underline hover:text-[#0D0B0A]"
							>
								{SITE_CONFIG.fallbackEmail}
							</a>
						</p>
					</div>
				</div>

				<div className="lg:col-span-7">
					<DiagnosticForm />
				</div>
			</div>
		</section>
	);
}
