import { ROTATING_MANIFESTO_WORDS } from "@/data/content";

import { EditorialTrailSection } from "./editorial-trail-section";
import { RotatingWord } from "./rotating-word";

export function ManifestoSection() {
	return (
		<div
			data-theme-section="dynamic"
			className="bg-[var(--theme-bg)] text-[var(--theme-text-primary)] transition-colors duration-500"
		>
			<section
				id="manifesto"
				className="px-[var(--page-margin)] pt-[var(--section-gap-xl)] pb-[var(--section-gap-sm)]"
			>
				<h2
					data-rotating-title=""
					data-step-duration="2"
					aria-label="Construo software que importa para produtos, equipes, operações, usuários e negócios."
					className="type-display-l max-w-[16ch] text-[var(--theme-text-primary)]"
				>
					<span aria-hidden="true">Construo software que importa para </span>
					<RotatingWord words={ROTATING_MANIFESTO_WORDS} stepDuration={2} />
				</h2>
			</section>

			<EditorialTrailSection />
		</div>
	);
}
