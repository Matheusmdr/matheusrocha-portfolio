"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { PRIMARY_NAV_ITEMS } from "@/data/content";

type HeaderTheme = "dark" | "light";

export default function Header() {
	const pathname = usePathname();
	const isHome = pathname === "/";
	const [theme, setTheme] = useState<HeaderTheme>(isHome ? "dark" : "light");
	const [menuOpen, setMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isHome) {
			setTheme("light");
			return;
		}

		let rafId = 0;

		const detectThemeUnderHeader = () => {
			rafId = 0;
			const pageRoot = document.getElementById("conteudo-principal");
			const pageTheme = pageRoot?.getAttribute("data-page-theme");

			const probeY = 36;
			const sections = document.querySelectorAll<HTMLElement>(
				"[data-theme-section]",
			);
			let matched: HeaderTheme = pageTheme === "dark" ? "dark" : "dark";

			for (const section of sections) {
				const rect = section.getBoundingClientRect();
				if (rect.top <= probeY && rect.bottom > probeY) {
					const attr = section.getAttribute("data-theme-section");
					if (attr === "dynamic") {
						matched = pageTheme === "dark" ? "dark" : "light";
					} else {
						matched = attr === "light" ? "light" : "dark";
					}
					break;
				}
			}

			if (pageTheme === "dark") {
				matched = "dark";
			}

			setTheme((prev) => (prev === matched ? prev : matched));
		};

		const schedule = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(detectThemeUnderHeader);
			}
		};

		const pageRoot = document.getElementById("conteudo-principal");
		const observer = pageRoot ? new MutationObserver(() => schedule()) : null;
		if (pageRoot && observer) {
			observer.observe(pageRoot, {
				attributes: true,
				attributeFilter: ["data-page-theme"],
			});
		}

		detectThemeUnderHeader();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule, { passive: true });

		return () => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
			}
			observer?.disconnect();
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [isHome]);

	useEffect(() => {
		if (!menuOpen) {
			return;
		}
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		closeButtonRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMenuOpen(false);
				menuButtonRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [menuOpen]);

	const isDark = theme === "dark";

	return (
		<>
			<header
				data-theme={theme}
				className={`fixed top-0 right-0 left-0 z-50 flex h-[var(--header-height)] items-center justify-between px-[var(--page-margin)] transition-colors duration-500 ${
					isDark ? "bg-transparent text-white" : "bg-white text-[#0D0B0A]"
				}`}
			>
				<Link
					href="/"
					aria-label="Matheus Rocha — Página inicial"
					className="inline-flex min-h-[44px] items-center text-[21px] font-bold tracking-[-0.04em] transition-opacity duration-200 hover:opacity-80"
				>
					{isDark ? (
						<span className="text-[#FF0090]">Matheus.</span>
					) : (
						<span className="text-[#0D0B0A]">
							Matheus<span className="text-[#FF0090]">.</span>
						</span>
					)}
				</Link>

				<nav
					aria-label="Navegação principal"
					className="hidden items-center gap-1 lg:flex xl:gap-3"
				>
					{PRIMARY_NAV_ITEMS.map((item) => (
						<a
							key={item.href}
							href={item.href}
							className={`inline-flex min-h-[44px] items-center px-3.5 text-[15px] font-medium tracking-[-0.01em] transition-opacity duration-150 hover:opacity-70 ${
								isDark ? "text-white" : "text-[#0D0B0A]"
							}`}
						>
							{item.label}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-3">
					<a
						href="/#diagnostico"
						className={`hidden min-h-[44px] cursor-pointer items-center justify-center rounded-full px-7 text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 lg:inline-flex ${
							isDark
								? "bg-white text-[#0D0B0A] hover:bg-white/90"
								: "bg-[#0D0B0A] text-white hover:bg-[#0D0B0A]/85"
						}`}
					>
						Vamos conversar
					</a>

					<button
						ref={menuButtonRef}
						type="button"
						onClick={() => setMenuOpen(true)}
						aria-expanded={menuOpen}
						aria-controls="mobile-navigation-drawer"
						className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors duration-200 lg:hidden ${
							isDark
								? "bg-white text-[#0D0B0A] hover:bg-white/90"
								: "bg-[#0D0B0A] text-white hover:bg-[#0D0B0A]/85"
						}`}
					>
						Menu
					</button>
				</div>
			</header>

			{menuOpen ? (
				<div
					id="mobile-navigation-drawer"
					role="dialog"
					aria-modal="true"
					aria-label="Menu de navegação"
					className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0D0B0A] px-[var(--page-margin)] pt-4 pb-8 text-white lg:hidden"
				>
					<div className="flex h-[54px] items-center justify-between">
						<Link
							href="/"
							onClick={() => setMenuOpen(false)}
							className="inline-flex min-h-[44px] items-center text-[21px] font-bold tracking-[-0.04em] text-[#FF0090]"
						>
							Matheus.
						</Link>
						<button
							ref={closeButtonRef}
							type="button"
							onClick={() => {
								setMenuOpen(false);
								menuButtonRef.current?.focus();
							}}
							aria-label="Fechar menu"
							className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#0D0B0A]"
						>
							<span>Fechar</span>
							<X aria-hidden="true" className="h-4 w-4" />
						</button>
					</div>

					<nav
						aria-label="Menu móvel"
						className="my-auto flex flex-col gap-2 py-8"
					>
						{PRIMARY_NAV_ITEMS.map((item) => (
							<a
								key={item.href}
								href={item.href}
								onClick={() => setMenuOpen(false)}
								className="inline-flex min-h-[54px] items-center text-4xl font-semibold tracking-[-0.04em] text-white transition-colors hover:text-[#FF0090]"
							>
								{item.label}.
							</a>
						))}
					</nav>

					<div className="flex flex-col gap-4 border-t border-white/15 pt-6">
						<button
							type="button"
							onClick={() => {
								setMenuOpen(false);
								const el = document.getElementById("diagnostico");
								if (el) {
									el.scrollIntoView({ behavior: "smooth" });
								} else {
									window.location.href = "/#diagnostico";
								}
							}}
							className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-[#0D0B0A] transition-colors hover:bg-white/90"
						>
							Vamos conversar
						</button>
						<p className="text-xs text-white/60">
							Presidente Prudente, SP · Atendimento remoto em todo o Brasil
						</p>
					</div>
				</div>
			) : null}
		</>
	);
}
