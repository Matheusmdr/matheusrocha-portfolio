"use client";

import { ArrowUpRight, Code2, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
	EXTRA_GITHUB_PROJECTS,
	PRODUCTION_PROJECTS,
	type ProductionProject,
} from "@/data/content";
import { getGsap } from "@/lib/gsap";

export function ProjectsShowcase() {
	const sectionRef = useRef<HTMLElement>(null);
	const pinStageRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const [mounted, setMounted] = useState(false);
	const [activeProject, setActiveProject] = useState<ProductionProject | null>(
		null,
	);
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		const section = sectionRef.current;
		const pinStage = pinStageRef.current;
		const track = trackRef.current;
		if (!section || !pinStage || !track) {
			return;
		}

		const { gsap, ScrollTrigger } = getGsap();
		const pageRoot = document.getElementById("conteudo-principal");

		const setPageTheme = (mode: "dark" | "light") => {
			if (pageRoot) {
				pageRoot.setAttribute("data-page-theme", mode);
			}
		};

		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			mm.add(
				"(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
				() => {
					const getScrollDistance = () =>
						Math.max(0, track.scrollWidth - window.innerWidth + 96);

					gsap.to(track, {
						x: () => -getScrollDistance(),
						ease: "none",
						scrollTrigger: {
							trigger: pinStage,
							pin: true,
							scrub: 0.6,
							start: "top top",
							end: () => `+=${Math.max(1400, getScrollDistance())}`,
							invalidateOnRefresh: true,
							anticipatePin: 1,
							onToggle: (self) => {
								if (self.isActive) {
									setPageTheme("dark");
								}
							},
							onUpdate: (self) => {
								const idx = Math.min(
									PRODUCTION_PROJECTS.length - 1,
									Math.floor(self.progress * PRODUCTION_PROJECTS.length),
								);
								setActiveIndex(idx);
							},
						},
					});
				},
			);

			ScrollTrigger.create({
				trigger: section,
				start: "top 60%",
				end: "bottom 78%",
				invalidateOnRefresh: true,
				onEnter: () => setPageTheme("dark"),
				onEnterBack: () => setPageTheme("dark"),
				onLeave: () => setPageTheme("light"),
				onLeaveBack: () => setPageTheme("light"),
			});

			ScrollTrigger.refresh();
		}, section);

		return () => {
			setPageTheme("light");
			mm.revert();
			ctx.revert();
		};
	}, []);

	useEffect(() => {
		if (!activeProject) {
			return;
		}
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		document.body.setAttribute("data-modal-open", "true");
		closeButtonRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setActiveProject(null);
			}
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			document.body.removeAttribute("data-modal-open");
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [activeProject]);

	return (
		<section
			ref={sectionRef}
			id="projetos"
			data-theme-section="dark"
			data-theme-trigger="dark"
			className="relative overflow-x-clip bg-[#0D0B0A] text-white transition-colors duration-500"
		>
			<span id="cases" className="scroll-anchor block" aria-hidden="true" />

			<div
				ref={pinStageRef}
				data-horizontal-scroll-section="true"
				className="flex flex-col py-[var(--section-gap-md)] lg:h-svh lg:justify-center lg:overflow-x-clip lg:py-0 lg:pt-[var(--header-height)]"
			>
				<div className="mb-6 flex flex-wrap items-end justify-between gap-4 px-[var(--page-margin)] lg:mb-8">
					<h2 className="type-display-l text-white">Projetos.</h2>
					<div className="flex flex-col items-start gap-2 sm:items-end">
						<p className="max-w-[42ch] text-sm leading-snug text-white/75 sm:text-right sm:text-base">
							Aplicações em produção com link ao vivo e código verificável no
							GitHub.
						</p>
						<p className="hidden font-mono text-xs font-medium text-white/65 lg:block">
							0{activeIndex + 1} / 0{PRODUCTION_PROJECTS.length}
						</p>
					</div>
				</div>

				<div
					ref={trackRef}
					data-horizontal-scroll-panel=""
					className="flex flex-col gap-6 px-[var(--page-margin)] lg:w-max lg:flex-row lg:gap-8 lg:will-change-transform"
				>
					{PRODUCTION_PROJECTS.map((project, idx) => (
						<button
							key={project.id}
							type="button"
							onClick={() => setActiveProject(project)}
							data-cursor-marquee-text="Ver projeto ·"
							aria-label={`Abrir detalhes do projeto ${project.title}`}
							className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-[16px] border border-white/12 bg-[#12100F] text-left text-white transition-all duration-300 hover:border-white/25 hover:shadow-[0_32px_80px_rgba(0,0,0,0.55)] lg:h-[68svh] lg:max-h-[700px] lg:min-h-[480px] lg:w-[86vw] lg:max-w-[1440px] lg:shrink-0"
						>
							<div className="flex w-full shrink-0 items-center justify-center bg-[#161311] p-3.5 sm:p-5 lg:h-[66%] lg:px-8 lg:py-6">
								<div className="relative aspect-[2544/926] w-full overflow-hidden rounded-[8px] border border-white/12 bg-[#0D0B0A] shadow-[0_16px_40px_rgba(0,0,0,0.5)] lg:h-full lg:w-auto lg:max-w-full lg:rounded-[10px]">
									<Image
										src={project.imageSrc}
										alt={project.imageAlt}
										fill
										priority={idx === 0}
										sizes="(max-width: 1023px) 92vw, 80vw"
										className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
									/>
								</div>
							</div>

							<div className="flex flex-1 items-center justify-between gap-4 border-t border-white/10 bg-[#0D0B0A] px-5 py-5 sm:px-7 sm:py-6 lg:px-10 lg:py-7">
								<div className="min-w-0">
									<p className="font-mono text-[11px] text-white/55 sm:text-xs">
										{project.contextTag}
									</p>
									<h3 className="type-card-title mt-1.5 text-white">
										{project.title}
									</h3>
									<p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-white/80 sm:text-[15px] lg:text-base">
										{project.shortSummary}
									</p>
								</div>
								<span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0D0B0A] transition-transform duration-300 group-hover:scale-105 lg:hidden">
									<ArrowUpRight aria-hidden="true" className="h-5 w-5" />
								</span>
							</div>
						</button>
					))}
				</div>
			</div>

			{mounted && activeProject
				? createPortal(
						<div
							role="dialog"
							aria-modal="true"
							aria-labelledby="case-modal-title"
							className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
						>
							<button
								type="button"
								aria-label="Fechar projeto"
								onClick={() => setActiveProject(null)}
								className="fixed inset-0 cursor-default bg-[#0D0B0A]/92 backdrop-blur-md"
							/>
							<div className="relative z-10 max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-[20px] border border-white/15 bg-[#0D0B0A] p-6 text-white shadow-2xl sm:p-8">
								<div className="flex items-start justify-between gap-4">
									<div>
										<p className="font-mono text-xs text-[#FF0090]">
											{activeProject.contextTag}
										</p>
										<h3
											id="case-modal-title"
											className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
										>
											{activeProject.title}
										</h3>
									</div>
									<button
										ref={closeButtonRef}
										type="button"
										onClick={() => setActiveProject(null)}
										aria-label="Fechar projeto"
										className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0D0B0A]"
									>
										<X aria-hidden="true" className="h-5 w-5" />
									</button>
								</div>

								<div className="mt-5 flex items-center justify-center rounded-[14px] border border-white/12 bg-[#161311] p-3 sm:p-4">
									<div className="relative aspect-[2544/926] w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#0D0B0A]">
										<Image
											src={activeProject.imageSrc}
											alt={activeProject.imageAlt}
											fill
											sizes="(max-width: 768px) 92vw, 720px"
											className="object-contain object-center"
										/>
									</div>
								</div>

								<div className="mt-6 space-y-5 border-t border-white/12 pt-6">
									<div>
										<p className="font-mono text-xs text-white/55">Desafio</p>
										<p className="mt-1.5 text-sm leading-relaxed text-white/85 sm:text-base">
											{activeProject.challenge}
										</p>
									</div>
									<div>
										<p className="font-mono text-xs text-white/55">
											Entrega real
										</p>
										<p className="mt-1.5 text-sm leading-relaxed text-white/85 sm:text-base">
											{activeProject.delivery}
										</p>
									</div>
									<div>
										<p className="font-mono text-xs text-white/55">
											Stack verificada no repositório
										</p>
										<div className="mt-2.5 flex flex-wrap gap-2">
											{activeProject.stack.map((tech) => (
												<span
													key={tech}
													className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-xs text-white/90"
												>
													{tech}
												</span>
											))}
										</div>
									</div>
								</div>

								<div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/12 pt-6">
									<a
										href={activeProject.liveUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#0D0B0A] transition-colors hover:bg-white/90"
									>
										<span>Visitar site ao vivo</span>
										<ExternalLink aria-hidden="true" className="h-4 w-4" />
									</a>
									{activeProject.repoUrl ? (
										<a
											href={activeProject.repoUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
										>
											<Code2 aria-hidden="true" className="h-4 w-4" />
											<span>Ver código no GitHub</span>
										</a>
									) : null}
									<button
										type="button"
										onClick={() => setActiveProject(null)}
										className="ml-auto inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-4 text-sm font-medium text-white/70 transition-colors hover:text-white"
									>
										Fechar projeto
									</button>
								</div>

								<div className="mt-6 border-t border-white/12 pt-5">
									<p className="font-mono text-xs text-white/55">
										Mais código real no GitHub (@Matheusmdr)
									</p>
									<div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
										{EXTRA_GITHUB_PROJECTS.map((extra) => (
											<a
												key={extra.name}
												href={extra.liveUrl ?? extra.repoUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="flex items-center justify-between gap-2 rounded-[12px] border border-white/12 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[#FF0090]"
											>
												<div>
													<p className="text-sm font-semibold text-white">
														{extra.name}
													</p>
													<p className="text-xs text-white/60">
														{extra.category}
													</p>
												</div>
												<ArrowUpRight
													aria-hidden="true"
													className="h-4 w-4 shrink-0 text-white/70"
												/>
											</a>
										))}
									</div>
								</div>
							</div>
						</div>,
						document.body,
					)
				: null}
		</section>
	);
}
