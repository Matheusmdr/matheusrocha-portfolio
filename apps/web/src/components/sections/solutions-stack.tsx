"use client";

import { type CSSProperties, useEffect, useRef } from "react";

import { SOLUTION_CARDS } from "@/data/content";
import { getGsap } from "@/lib/gsap";

import { ParagraphSweep } from "./paragraph-sweep";

export function SolutionsStack() {
	const flowRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const flow = flowRef.current;
		if (!flow) {
			return;
		}

		const { gsap } = getGsap();
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			mm.add(
				"(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
				() => {
					const items = gsap.utils.toArray<HTMLElement>(
						".projects-stack__item",
						flow,
					);

					items.forEach((item, index) => {
						const nextItem = items[index + 1];
						const target = item.querySelector<HTMLElement>(
							"[data-projects-stacking-card-target]",
						);
						if (!nextItem || !target) {
							return;
						}

						gsap.to(target, {
							scale: 0.92,
							"--stack-dim": 0.24,
							ease: "none",
							scrollTrigger: {
								trigger: nextItem,
								start: "top 90%",
								end: "top 16%",
								scrub: true,
							},
						});
					});
				},
			);
		}, flow);

		return () => {
			mm.revert();
			ctx.revert();
		};
	}, []);

	return (
		<section
			id="solucoes"
			data-theme-section="light"
			data-projects-stacking-init=""
			className="bg-white px-[var(--page-margin)] pt-4 pb-[var(--section-gap-xl)] text-[#0D0B0A]"
		>
			<span id="servicos" className="scroll-anchor block" aria-hidden="true" />

			<div className="max-w-[1120px]">
				<h2 className="type-display-l text-[#0D0B0A]">Especialidades.</h2>
				<div className="mt-6 lg:mt-8">
					<ParagraphSweep className="type-editorial">
						Quatro frentes técnicas que domino da interface no Figma ao banco de
						dados em produção.
					</ParagraphSweep>
				</div>
			</div>

			<div ref={flowRef} className="projects-stack__flow mt-14 lg:mt-20">
				<ol className="flex flex-col gap-6 lg:gap-10">
					{SOLUTION_CARDS.map((card, index) => (
						<li
							key={card.number}
							style={
								{
									"--stack-index": index,
									zIndex: (index + 1) * 10,
								} as CSSProperties
							}
							className="projects-stack__item"
						>
							<article
								data-projects-stacking-card-target=""
								className="flex min-h-[420px] flex-col justify-between gap-12 overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F7F7F7] p-7 shadow-[0_-18px_40px_rgba(13,11,10,0.08)] sm:p-10 lg:min-h-[580px] lg:gap-16 lg:p-14 xl:min-h-[640px] xl:p-16"
							>
								<div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
									<span className="type-solution-num text-[#FF0090]">
										{card.number}
									</span>
									<p className="font-mono text-xs tracking-[-0.01em] text-[#525252] sm:text-right sm:text-[13px]">
										{card.stackTags.join(" · ")}
									</p>
								</div>

								<div className="relative z-10 grid grid-cols-1 gap-8 pb-2 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-4">
									<div className="lg:col-span-7">
										<h3 className="font-display text-[clamp(2rem,3.6vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-[#0D0B0A]">
											{card.title}
										</h3>
										<p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#525252] sm:text-lg lg:text-xl">
											{card.summary}
										</p>
									</div>

									<div className="flex flex-col justify-between gap-8 lg:col-span-5">
										<ul className="space-y-3 text-sm leading-relaxed text-[#0D0B0A] sm:text-[15px]">
											{card.deliverables.map((item) => (
												<li key={item} className="flex items-start gap-2.5">
													<span
														aria-hidden="true"
														className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF0090]"
													/>
													<span>{item}</span>
												</li>
											))}
										</ul>

										<div>
											<a
												href="/#diagnostico"
												className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0D0B0A] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0D0B0A]/85"
											>
												Conversar sobre esta frente
											</a>
										</div>
									</div>
								</div>
							</article>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
