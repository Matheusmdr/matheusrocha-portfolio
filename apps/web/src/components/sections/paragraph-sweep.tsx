"use client";

import { useEffect, useRef, useState } from "react";

import { getGsap } from "@/lib/gsap";

interface ParagraphSweepProps {
	children: string;
	className?: string;
}

export function ParagraphSweep({
	children,
	className = "",
}: ParagraphSweepProps) {
	const spanRef = useRef<HTMLSpanElement>(null);
	const [enhanced, setEnhanced] = useState(false);

	useEffect(() => {
		const el = spanRef.current;
		if (!el) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		setEnhanced(true);
		const { gsap } = getGsap();

		const ctx = gsap.context(() => {
			gsap.fromTo(
				el,
				{ backgroundPosition: "100% 0%" },
				{
					backgroundPosition: "0% 0%",
					ease: "none",
					scrollTrigger: {
						trigger: el,
						start: "top 84%",
						end: "bottom 42%",
						scrub: true,
					},
				},
			);
		}, el);

		return () => ctx.revert();
	}, []);

	return (
		<p data-anim="paragraph-sweep" className={className}>
			<span
				ref={spanRef}
				className={
					enhanced
						? "paragraph-sweep-span"
						: "text-[var(--theme-text-primary,#0D0B0A)]"
				}
			>
				{children}
			</span>
		</p>
	);
}
