"use client";

import { useEffect, useRef, useState } from "react";

import {
	LOGO_WALL_ITEMS,
	type LogoWallEntry,
	type LogoWallId,
} from "@/data/content";
import { getGsap } from "@/lib/gsap";

const VISIBLE_SLOTS = 8;

function BrandLogoSvg({ id, label }: { id: LogoWallId; label: string }) {
	switch (id) {
		case "irpp":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<circle
							cx="14"
							cy="14"
							r="9.5"
							stroke="currentColor"
							strokeWidth="2.1"
						/>
						<circle cx="14" cy="14" r="3.4" fill="currentColor" />
						<path
							d="M14 2.5V6.5M14 21.5V25.5M2.5 14H6.5M21.5 14H25.5"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
						/>
					</svg>
					<span className="font-display text-[19px] font-bold tracking-[0.04em] uppercase sm:text-[21px]">
						{label}
					</span>
				</span>
			);
		case "seguro-light":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<path
							d="M14 2.5L24 6.5V13.8C24 19.6 19.8 24.4 14 26C8.2 24.4 4 19.6 4 13.8V6.5L14 2.5Z"
							stroke="currentColor"
							strokeWidth="2.2"
						/>
						<path
							d="M15.2 7.5L10.5 14.8H14.4L12.8 20.5L17.8 13.2H13.9L15.2 7.5Z"
							fill="currentColor"
						/>
					</svg>
					<span className="font-display text-[18px] font-semibold tracking-[-0.03em] sm:text-[20px]">
						{label}
					</span>
				</span>
			);
		case "petroplus":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<path
							d="M14 2.5L24 8.2V19.8L14 25.5L4 19.8V8.2L14 2.5Z"
							stroke="currentColor"
							strokeWidth="2.2"
						/>
						<path
							d="M14 9V19M9 14H19"
							stroke="currentColor"
							strokeWidth="2.4"
							strokeLinecap="square"
						/>
					</svg>
					<span className="font-display text-[17px] font-bold tracking-[0.04em] uppercase sm:text-[18px]">
						{label}
					</span>
				</span>
			);
		case "otologic":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<circle cx="11" cy="14" r="3.2" fill="currentColor" />
						<path
							d="M16.5 9.5C18.3 10.7 19.4 12.2 19.4 14C19.4 15.8 18.3 17.3 16.5 18.5"
							stroke="currentColor"
							strokeWidth="2.2"
							strokeLinecap="round"
						/>
						<path
							d="M19.8 6C22.6 8 24.2 10.8 24.2 14C24.2 17.2 22.6 20 19.8 22"
							stroke="currentColor"
							strokeWidth="2.2"
							strokeLinecap="round"
						/>
						<circle
							cx="11"
							cy="14"
							r="7.2"
							stroke="currentColor"
							strokeWidth="2"
						/>
					</svg>
					<span className="font-display text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
						{label}
					</span>
				</span>
			);
		case "vo-jorge":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<path
							d="M14 24V5"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
						/>
						<path
							d="M14 10C10.2 10 7.5 7.6 7.5 4.5C10.8 4.5 14 6.6 14 10Z"
							fill="currentColor"
						/>
						<path
							d="M14 10C17.8 10 20.5 7.6 20.5 4.5C17.2 4.5 14 6.6 14 10Z"
							fill="currentColor"
						/>
						<path
							d="M14 17C9.8 17 6.8 14.3 6.8 11C10.6 11 14 13.4 14 17Z"
							fill="currentColor"
						/>
						<path
							d="M14 17C18.2 17 21.2 14.3 21.2 11C17.4 11 14 13.4 14 17Z"
							fill="currentColor"
						/>
					</svg>
					<span className="font-display text-[18px] font-bold tracking-[-0.02em] sm:text-[20px]">
						{label}
					</span>
				</span>
			);
		case "educaba":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<rect
							x="3.5"
							y="15.5"
							width="5.5"
							height="9"
							rx="1.5"
							fill="currentColor"
						/>
						<rect
							x="11.2"
							y="10.5"
							width="5.5"
							height="14"
							rx="1.5"
							fill="currentColor"
						/>
						<rect
							x="19"
							y="4.5"
							width="5.5"
							height="20"
							rx="1.5"
							fill="currentColor"
						/>
					</svg>
					<span className="font-display text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
						{label}
					</span>
				</span>
			);
		case "t2r":
			return (
				<span className="inline-flex items-center gap-2 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 64 28"
						className="h-7 w-auto"
						fill="none"
					>
						<path d="M4 6H20V10H14V23H10V10H4V6Z" fill="currentColor" />
						<path
							d="M24 10.5C24 7.7 26.3 5.8 30 5.8C33.7 5.8 36 7.7 36 10.4C36 12.6 34.7 14 31.8 15.8L29.1 17.4V19H36.2V23H23.8V16.8L29.2 13.4C31.1 12.2 31.8 11.4 31.8 10.5C31.8 9.6 31.1 9.1 30 9.1C28.8 9.1 28 9.7 28 10.8H24V10.5Z"
							fill="currentColor"
						/>
						<path
							d="M41 6H50.5C54.4 6 56.8 8 56.8 11.3C56.8 13.7 55.5 15.4 53.3 16.1L57.5 23H52.8L49.1 16.7H45.2V23H41V6ZM49.9 13.3C51.6 13.3 52.6 12.5 52.6 11.3C52.6 10.1 51.6 9.4 49.9 9.4H45.2V13.3H49.9Z"
							fill="currentColor"
						/>
					</svg>
					<span className="sr-only">{label}</span>
				</span>
			);
		case "vida":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<rect
							x="11"
							y="3.5"
							width="6"
							height="21"
							rx="2"
							fill="currentColor"
						/>
						<rect
							x="3.5"
							y="11"
							width="21"
							height="6"
							rx="2"
							fill="currentColor"
						/>
					</svg>
					<span className="font-display text-[17px] font-semibold tracking-[-0.025em] sm:text-[19px]">
						{label}
					</span>
				</span>
			);
		case "nextjs":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<circle
							cx="14"
							cy="14"
							r="11"
							stroke="currentColor"
							strokeWidth="2.1"
						/>
						<path
							d="M10.2 19.2V9.5L19.4 21.6"
							stroke="currentColor"
							strokeWidth="2.1"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<path
							d="M18.2 9.5V15.4"
							stroke="currentColor"
							strokeWidth="2.1"
							strokeLinecap="round"
						/>
					</svg>
					<span className="font-display text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
						{label}
					</span>
				</span>
			);
		case "laravel":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<path
							d="M4.5 7.5L10 4.5L15.5 7.5V14L10 17L4.5 14V7.5Z"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinejoin="round"
						/>
						<path
							d="M15.5 14L20.5 11.2L24.5 13.5V19.5L15.5 24.5L10 21.5V17"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinejoin="round"
						/>
					</svg>
					<span className="font-display text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
						{label}
					</span>
				</span>
			);
		case "typescript":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<rect
							x="3.5"
							y="3.5"
							width="21"
							height="21"
							rx="4"
							stroke="currentColor"
							strokeWidth="2.1"
						/>
						<path
							d="M8 12.2H14.5M11.25 12.2V20"
							stroke="currentColor"
							strokeWidth="2.1"
							strokeLinecap="round"
						/>
						<path
							d="M20.2 13.6C19.6 12.6 18.6 12.2 17.5 12.2C16.2 12.2 15.4 13 15.4 14C15.4 15.1 16.2 15.6 17.7 16C19.4 16.5 20.4 17.1 20.4 18.4C20.4 19.6 19.3 20.3 17.8 20.3C16.4 20.3 15.4 19.7 14.9 18.7"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
						/>
					</svg>
					<span className="font-display text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
						{label}
					</span>
				</span>
			);
		case "openai":
			return (
				<span className="inline-flex items-center gap-2.5 text-current">
					<svg
						aria-hidden="true"
						viewBox="0 0 28 28"
						className="h-6 w-6 shrink-0"
						fill="none"
					>
						<path
							d="M14 4.2L22.2 9V18.8L14 23.6L5.8 18.8V9L14 4.2Z"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinejoin="round"
						/>
						<path
							d="M14 4.2V14M22.2 9L14 14M22.2 18.8L14 14M14 23.6V14M5.8 18.8L14 14M5.8 9L14 14"
							stroke="currentColor"
							strokeWidth="1.6"
							strokeLinecap="round"
						/>
						<circle cx="14" cy="14" r="2.6" fill="currentColor" />
					</svg>
					<span className="font-display text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
						{label}
					</span>
				</span>
			);
	}
}

export function LogoWallSection() {
	const [slots, setSlots] = useState<LogoWallEntry[]>(() =>
		LOGO_WALL_ITEMS.slice(0, VISIBLE_SLOTS),
	);
	const queueRef = useRef<LogoWallEntry[]>(
		LOGO_WALL_ITEMS.slice(VISIBLE_SLOTS),
	);
	const lastSlotRef = useRef<number>(-1);
	const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

	useEffect(() => {
		if (LOGO_WALL_ITEMS.length <= VISIBLE_SLOTS) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const { gsap } = getGsap();

		const timer = window.setInterval(() => {
			let slotIdx = Math.floor(Math.random() * VISIBLE_SLOTS);
			if (slotIdx === lastSlotRef.current) {
				slotIdx = (slotIdx + 1) % VISIBLE_SLOTS;
			}
			lastSlotRef.current = slotIdx;

			const el = itemRefs.current[slotIdx];
			const nextEntry = queueRef.current.shift();
			if (!el || !nextEntry) {
				return;
			}

			gsap.to(el, {
				opacity: 0,
				y: -10,
				duration: 0.32,
				ease: "power2.in",
				onComplete: () => {
					setSlots((prev) => {
						const current = prev[slotIdx];
						if (current) {
							queueRef.current.push(current);
						}
						const updated = [...prev];
						updated[slotIdx] = nextEntry;
						return updated;
					});

					gsap.fromTo(
						el,
						{ opacity: 0, y: 10 },
						{ opacity: 1, y: 0, duration: 0.42, ease: "power2.out" },
					);
				},
			});
		}, 1850);

		return () => window.clearInterval(timer);
	}, []);

	return (
		<section
			id="clientes-stack"
			data-theme-section="dynamic"
			data-logo-wall-cycle-init=""
			aria-label="Empresas atendidas e tecnologias em produção"
			className="bg-[var(--theme-bg)] px-[var(--page-margin)] pt-4 pb-[var(--section-gap-lg)] text-[var(--theme-text-primary)] transition-colors duration-500"
		>
			<div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
				<p className="text-sm font-medium text-[var(--theme-text-secondary)]">
					Projetos entregues &amp; stack em produção
				</p>
				<p className="font-mono text-xs text-[var(--theme-text-secondary)]">
					github.com/Matheusmdr
				</p>
			</div>

			<ul
				data-logo-wall-list=""
				className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4"
			>
				{slots.map((entry, idx) => (
					<li
						key={`logo-slot-${idx}`}
						data-logo-wall-item=""
						className="flex h-[136px] items-center justify-center overflow-hidden rounded-[8px] bg-[#F7F7F7] px-5 text-center text-[#0D0B0A] transition-colors duration-500 lg:h-[172px] [[data-page-theme='dark']_&]:bg-white/[0.06] [[data-page-theme='dark']_&]:text-white"
					>
						<div
							ref={(el) => {
								itemRefs.current[idx] = el;
							}}
							className="flex items-center justify-center will-change-transform"
						>
							<BrandLogoSvg id={entry.id} label={entry.label} />
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
