"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef } from "react";

import {
	FACTUAL_METRICS,
	METHOD_STEPS,
	RADIAL_MARQUEE_ITEMS,
} from "@/data/content";
import { getGsap } from "@/lib/gsap";

export function MethodSection() {
	const radialSectionRef = useRef<HTMLDivElement>(null);
	const radialListRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const container = radialSectionRef.current;
		const list = radialListRef.current;
		if (!container || !list) {
			return;
		}

		const { gsap } = getGsap();
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			mm.add(
				"(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
				() => {
					const totalRotation = (RADIAL_MARQUEE_ITEMS.length - 1) * 16;
					gsap.fromTo(
						list,
						{ rotation: 14 },
						{
							rotation: 14 - totalRotation,
							ease: "none",
							scrollTrigger: {
								trigger: container,
								pin: true,
								scrub: 0.8,
								start: "top top",
								end: "+=1900",
								invalidateOnRefresh: true,
								anticipatePin: 1,
							},
						},
					);
				},
			);
		}, container);

		return () => {
			mm.revert();
			ctx.revert();
		};
	}, []);

	return (
		<section
			id="metodo"
			data-theme-section="light"
			className="bg-white text-[#0D0B0A]"
		>
			<span id="processo" className="scroll-anchor block" aria-hidden="true" />

			<div
				ref={radialSectionRef}
				data-radial-cards-marquee="true"
				className="radial-cards-marquee bg-white text-[#0D0B0A]"
			>
				<div className="flex flex-1 flex-col justify-center gap-10 px-[var(--page-margin)] lg:gap-12">
					<div className="max-w-[1280px] shrink-0">
						<h2 className="type-display-l text-[#0D0B0A]">Trajetória.</h2>
						<p className="mt-4 max-w-[48ch] text-base leading-relaxed font-medium text-[#525252] sm:text-xl lg:text-2xl">
							Bacharel em Ciência da Computação pela UNESP, atuando do protótipo
							à produção em interfaces, APIs e integrações.
						</p>
					</div>

					<div className="radial-cards-marquee__collection hidden pb-6 lg:block">
						<div ref={radialListRef} data-radial-cards-marquee-list="">
							{RADIAL_MARQUEE_ITEMS.map((item, idx) => (
								<div
									key={item.id}
									style={{ "--card": idx + 1 } as CSSProperties}
									className="w-[248px] xl:w-[276px]"
								>
									{item.kind === "image" ? (
										<a
											href={item.href}
											target="_blank"
											rel="noopener noreferrer"
											data-cursor-marquee-text="Visitar site ·"
											className="group flex aspect-square w-full flex-col overflow-hidden rounded-[16px] border border-black/15 bg-[#0D0B0A] shadow-[0_24px_48px_rgba(13,11,10,0.18)]"
										>
											<div className="flex h-[58%] w-full shrink-0 items-center justify-center bg-[#161311] px-3 py-3">
												<div className="relative aspect-[2544/926] w-full overflow-hidden rounded-[6px] border border-white/12 bg-[#0D0B0A] shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
													<Image
														src={item.imageSrc}
														alt={item.imageAlt}
														fill
														sizes="260px"
														className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
													/>
												</div>
											</div>
											<div className="flex h-[42%] flex-col justify-center border-t border-white/10 bg-[#0D0B0A] px-4 py-3 text-white">
												<p className="font-display text-[17px] leading-tight font-semibold tracking-[-0.02em] text-white">
													{item.title}
												</p>
												<p className="mt-1 text-xs leading-snug text-white/75">
													{item.caption}
												</p>
											</div>
										</a>
									) : (
										<div
											className={`flex aspect-square w-full flex-col justify-between rounded-[16px] p-6 shadow-[0_20px_44px_rgba(13,11,10,0.1)] ${
												item.tone === "dark"
													? "border border-white/10 bg-[#0D0B0A] text-white"
													: item.tone === "accent"
														? "bg-[#B80068] text-white"
														: "border border-black/15 bg-[#F7F7F7] text-[#0D0B0A]"
											}`}
										>
											<span
												className={`font-display text-4xl font-semibold tracking-[-0.04em] ${
													item.tone === "light"
														? "text-[#FF0090]"
														: "text-white"
												}`}
											>
												{item.value}
											</span>
											<div>
												<p className="font-display text-xl font-semibold tracking-[-0.02em]">
													{item.title}
												</p>
												<p
													className={`mt-1.5 text-sm leading-relaxed ${
														item.tone === "light"
															? "text-[#525252]"
															: "text-white/90"
													}`}
												>
													{item.caption}
												</p>
											</div>
										</div>
									)}
								</div>
							))}
						</div>
					</div>

					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
						{RADIAL_MARQUEE_ITEMS.slice(0, 6).map((item) =>
							item.kind === "image" ? (
								<a
									key={item.id}
									href={item.href}
									target="_blank"
									rel="noopener noreferrer"
									className="flex w-full flex-col overflow-hidden rounded-[16px] border border-black/15 bg-[#0D0B0A]"
								>
									<div className="flex w-full items-center justify-center bg-[#161311] p-3">
										<div className="relative aspect-[2544/926] w-full overflow-hidden rounded-[6px] border border-white/12 bg-[#0D0B0A]">
											<Image
												src={item.imageSrc}
												alt={item.imageAlt}
												fill
												sizes="(max-width: 640px) 92vw, 46vw"
												className="object-contain object-center"
											/>
										</div>
									</div>
									<div className="border-t border-white/10 bg-[#0D0B0A] px-4 py-3.5 text-white">
										<p className="font-display text-lg leading-tight font-semibold text-white">
											{item.title}
										</p>
										<p className="mt-1 text-xs leading-snug text-white/75">
											{item.caption}
										</p>
									</div>
								</a>
							) : (
								<div
									key={item.id}
									className={`flex min-h-[200px] flex-col justify-between rounded-[16px] p-6 ${
										item.tone === "dark"
											? "border border-white/10 bg-[#0D0B0A] text-white"
											: item.tone === "accent"
												? "bg-[#B80068] text-white"
												: "border border-black/15 bg-[#F7F7F7] text-[#0D0B0A]"
									}`}
								>
									<span
										className={`font-display text-3xl font-semibold tracking-[-0.04em] ${
											item.tone === "light" ? "text-[#FF0090]" : "text-white"
										}`}
									>
										{item.value}
									</span>
									<div>
										<p className="font-display text-lg font-semibold">
											{item.title}
										</p>
										<p
											className={`mt-1 text-sm ${
												item.tone === "light"
													? "text-[#525252]"
													: "text-white/90"
											}`}
										>
											{item.caption}
										</p>
									</div>
								</div>
							),
						)}
					</div>
				</div>
			</div>

			<div className="px-[var(--page-margin)] pt-12 pb-[var(--section-gap-xl)]">
				<div className="grid grid-cols-1 gap-6 border-y border-black/12 py-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8 lg:py-12">
					{FACTUAL_METRICS.map((metric) => (
						<div key={metric.value} className="flex flex-col justify-between">
							<p className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#0D0B0A] sm:text-4xl">
								{metric.value}
							</p>
							<p className="mt-3 text-sm leading-relaxed text-[#525252]">
								{metric.label}
							</p>
						</div>
					))}
				</div>

				<div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-16 lg:gap-12">
					{METHOD_STEPS.map((step) => (
						<div key={step.number} className="flex flex-col">
							<span className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#FF0090] sm:text-3xl">
								{step.number}
							</span>
							<h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#0D0B0A] sm:text-2xl">
								{step.title}
							</h3>
							<p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
								{step.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
