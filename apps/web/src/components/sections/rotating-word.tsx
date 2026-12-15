"use client";

import { useEffect, useRef, useState } from "react";

import { getGsap } from "@/lib/gsap";

interface RotatingWordProps {
	words: readonly string[];
	stepDuration?: number;
}

export function RotatingWord({ words, stepDuration = 2 }: RotatingWordProps) {
	const [pair, setPair] = useState<{
		current: number;
		previous: number | null;
	}>({ current: 0, previous: null });
	const incomingRef = useRef<HTMLSpanElement>(null);
	const outgoingRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		if (words.length <= 1) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const timer = window.setInterval(() => {
			setPair((prev) => ({
				current: (prev.current + 1) % words.length,
				previous: prev.current,
			}));
		}, stepDuration * 1000);

		return () => window.clearInterval(timer);
	}, [words.length, stepDuration]);

	useEffect(() => {
		if (pair.previous === null) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const incoming = incomingRef.current;
		const outgoing = outgoingRef.current;
		const { gsap } = getGsap();

		const ctx = gsap.context(() => {
			if (outgoing) {
				gsap.fromTo(
					outgoing,
					{ yPercent: 0, opacity: 1 },
					{
						yPercent: -150,
						opacity: 0,
						duration: 0.65,
						ease: "power4.inOut",
					},
				);
			}
			if (incoming) {
				gsap.fromTo(
					incoming,
					{ yPercent: 150, opacity: 0 },
					{
						yPercent: 0,
						opacity: 1,
						duration: 0.65,
						ease: "power4.inOut",
					},
				);
			}
		});

		return () => ctx.revert();
	}, [pair]);

	const activeWord = words[pair.current] ?? words[0] ?? "";
	const previousWord =
		pair.previous !== null ? (words[pair.previous] ?? "") : null;

	return (
		<span aria-hidden="true" className="rotating-line-mask text-[#FF0090]">
			{previousWord !== null ? (
				<span
					ref={outgoingRef}
					key={`out-${pair.previous}-${pair.current}`}
					className="rotating-line pointer-events-none select-none"
				>
					{previousWord}
				</span>
			) : null}
			<span
				ref={incomingRef}
				key={`in-${pair.current}`}
				className="rotating-line"
			>
				{activeWord}
			</span>
		</span>
	);
}
