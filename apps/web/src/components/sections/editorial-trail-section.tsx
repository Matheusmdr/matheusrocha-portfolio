import { ParagraphSweep } from "./paragraph-sweep";

export function EditorialTrailSection() {
	return (
		<section
			id="editorial"
			className="px-[var(--page-margin)] pt-8 pb-[var(--section-gap-lg)] lg:py-[var(--section-gap-lg)]"
		>
			<div className="max-w-[1120px]">
				<ParagraphSweep className="type-editorial">
					Código limpo em React, Next.js, TypeScript e Laravel. Da interface no
					Figma à API em produção, conectando front-end responsivo, tempo real e
					integração entre sistemas.
				</ParagraphSweep>

				<div className="mt-10 sm:mt-12">
					<a
						href="/#diagnostico"
						className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--theme-text-primary)] px-7 text-[15px] font-semibold text-[var(--theme-text-inverse)] transition-opacity duration-200 hover:opacity-85"
					>
						Entrar em contato
					</a>
				</div>
			</div>
		</section>
	);
}
