"use client";

import { useEffect, useRef, useState } from "react";

import { getGsap } from "@/lib/gsap";

export function CursorMarquee() {
	const cursorRef = useRef<HTMLDivElement>(null);
	const [activeText, setActiveText] = useState("Ver projeto ·");
	const [isActive, setIsActive] = useState(false);
	const [isInverted, setIsInverted] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);

	useEffect(() => {
		const cursor = cursorRef.current;
		if (!cursor) {
			return;
		}

		const finePointer = window.matchMedia(
			"(hover: hover) and (pointer: fine) and (min-width: 1024px)",
		);
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		if (!finePointer.matches || reducedMotion.matches) {
			return;
		}

		const { gsap } = getGsap();

		gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -200, y: -200 });
		const moveX = gsap.quickTo(cursor, "x", {
			duration: 0.2,
			ease: "power3.out",
		});
		const moveY = gsap.quickTo(cursor, "y", {
			duration: 0.2,
			ease: "power3.out",
		});

		const syncModalState = () => {
			const hasModal =
				document.body.getAttribute("data-modal-open") === "true" ||
				Boolean(document.querySelector('[role="dialog"]'));
			setModalOpen(hasModal);
			if (hasModal) {
				setIsActive(false);
			}
		};

		const observer = new MutationObserver(syncModalState);
		observer.observe(document.body, {
			attributes: true,
			attributeFilter: ["data-modal-open"],
			childList: true,
		});
		syncModalState();

		const handlePointerMove = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") {
				return;
			}
			if (
				document.body.getAttribute("data-modal-open") === "true" ||
				document.querySelector('[role="dialog"]')
			) {
				setModalOpen(true);
				setIsActive(false);
				return;
			}

			moveX(event.clientX);
			moveY(event.clientY);

			const target = event.target as HTMLElement | null;
			if (target?.closest('[role="dialog"]')) {
				setIsActive(false);
				return;
			}

			const marqueeTarget = target?.closest<HTMLElement>(
				"[data-cursor-marquee-text]",
			);

			if (marqueeTarget) {
				const text = marqueeTarget.getAttribute("data-cursor-marquee-text");
				if (text) {
					setActiveText(text);
				}

				const pageTheme = document
					.getElementById("conteudo-principal")
					?.getAttribute("data-page-theme");
				const insideDarkCard = Boolean(
					marqueeTarget.closest(
						'[data-theme-section="dark"], [data-theme-trigger="dark"], [data-cursor-tone="dark"]',
					),
				);
				setIsInverted(pageTheme === "dark" || insideDarkCard);
				setIsActive(true);
			} else {
				setIsActive(false);
			}
		};

		const hideCursor = () => {
			setIsActive(false);
		};

		window.addEventListener("pointermove", handlePointerMove, {
			passive: true,
		});
		window.addEventListener("pointerdown", hideCursor, { passive: true });
		window.addEventListener("scroll", hideCursor, { passive: true });
		document.addEventListener("pointerleave", hideCursor);
		window.addEventListener("blur", hideCursor);

		return () => {
			observer.disconnect();
			window.removeEventListener("pointermove", handlePointerMove);
			window.removeEventListener("pointerdown", hideCursor);
			window.removeEventListener("scroll", hideCursor);
			document.removeEventListener("pointerleave", hideCursor);
			window.removeEventListener("blur", hideCursor);
		};
	}, []);

	const cleanText = activeText.trim();
	const repeatedPhrase = `${cleanText} ${cleanText} `;
	const effectiveActive = isActive && !modalOpen;

	return (
		<div
			ref={cursorRef}
			aria-hidden="true"
			data-cursor-marquee-status={effectiveActive ? "active" : "inactive"}
			data-cursor-inverted={isInverted ? "true" : "false"}
			className={`cursor-marquee ${
				modalOpen ? "pointer-events-none opacity-0" : ""
			}`}
		>
			<div className="cursor-marquee__card">
				<div className="cursor-marquee__track">
					<span className="cursor-marquee__text-span">{repeatedPhrase}</span>
					<span aria-hidden="true" className="cursor-marquee__text-span">
						{repeatedPhrase}
					</span>
				</div>
			</div>
		</div>
	);
}
