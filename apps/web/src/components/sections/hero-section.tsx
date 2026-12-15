"use client";

import { useEffect, useRef } from "react";

import { getGsap } from "@/lib/gsap";

import { HeroFloatingPreview } from "./hero-floating-preview";
import { HeroMonogramSculpture } from "./hero-monogram-sculpture";

export function HeroSection() {
	const revealRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const group = revealRef.current;
		if (!group) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const { gsap } = getGsap();
		const ctx = gsap.context(() => {
			gsap.from("[data-hero-reveal]", {
				y: "1.2em",
				opacity: 0,
				duration: 0.9,
				stagger: 0.09,
				ease: "power3.out",
				clearProps: "transform,opacity",
			});
		}, group);

		return () => ctx.revert();
	}, []);

	return (
		<section
			id="inicio"
			data-theme-section="dark"
			className="relative flex min-h-svh w-full flex-col justify-between gap-6 overflow-x-clip bg-[#0D0B0A] px-[var(--page-margin)] pt-[88px] pb-8 text-white lg:justify-end lg:gap-0 lg:pt-[92px] lg:pb-12"
		>
			<HeroMonogramSculpture />

			<div className="relative z-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
				<div ref={revealRef} data-reveal-group="" className="max-w-[820px]">
					<h1 data-hero-reveal="" className="type-hero text-white">
						Olá.
						<span className="sr-only">
							{" "}
							Matheus Rocha: Desenvolvedor Full Stack com foco em Front-end,
							React, Next.js, TypeScript, Laravel e Python.
						</span>
					</h1>
					<p
						data-hero-reveal=""
						className="mt-4 max-w-[58ch] text-base leading-[1.35] font-semibold tracking-[-0.02em] text-white/90 sm:text-lg lg:mt-5 lg:text-[21px]"
					>
						Desenvolvedor Full Stack com foco em Front-end, produtos web e
						sistemas em produção.
					</p>
				</div>

				<div className="w-full lg:w-1/4 lg:shrink-0">
					<HeroFloatingPreview />
				</div>
			</div>
		</section>
	);
}
