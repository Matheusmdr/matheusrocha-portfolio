import { FAQ_ITEMS } from "@/data/content";

import { FaqAccordion } from "./faq-accordion";

export function FaqSection() {
	return (
		<section
			id="faq"
			data-theme-section="light"
			className="bg-white px-[var(--page-margin)] pt-[var(--section-gap-lg)] pb-[var(--section-gap-xl)] text-[#0D0B0A]"
		>
			<div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
				<div className="lg:col-span-5">
					<h2 className="type-display-l text-[#0D0B0A]">Perguntas.</h2>
					<p className="mt-4 max-w-[34ch] text-base leading-relaxed text-[#525252] sm:text-lg">
						Respostas rápidas sobre minha stack, experiência, projetos e
						disponibilidade.
					</p>
				</div>

				<div className="lg:col-span-7">
					<FaqAccordion items={FAQ_ITEMS} />
				</div>
			</div>
		</section>
	);
}
