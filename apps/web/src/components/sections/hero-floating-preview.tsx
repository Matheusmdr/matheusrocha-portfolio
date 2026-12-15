"use client";

import { ArrowUpRight, Code2, ExternalLink, Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
	ARCHITECTURE_SCENARIOS,
	EXTRA_GITHUB_PROJECTS,
	PRODUCTION_PROJECTS,
} from "@/data/content";
import { getGsap } from "@/lib/gsap";

type LightboxTab = "projects" | "architecture";

export function HeroFloatingPreview() {
	const [open, setOpen] = useState(false);
	const [mounted, setMounted] = useState(false);
	const [lightboxTab, setLightboxTab] = useState<LightboxTab>("projects");
	const [activeProjectIdx, setActiveProjectIdx] = useState(0);
	const [activeArchTab, setActiveArchTab] = useState(0);
	const [previewSlide, setPreviewSlide] = useState(0);
	const [stickyHidden, setStickyHidden] = useState(false);

	const triggerRef = useRef<HTMLButtonElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}
		const timer = window.setInterval(() => {
			setPreviewSlide((prev) => (prev + 1) % PRODUCTION_PROJECTS.length);
		}, 3200);
		return () => window.clearInterval(timer);
	}, []);

	useEffect(() => {
		const projectsEl = document.getElementById("projetos");
		if (!projectsEl) {
			return;
		}

		const { ScrollTrigger } = getGsap();
		const trigger = ScrollTrigger.create({
			trigger: projectsEl,
			start: "top 85%",
			onEnter: () => setStickyHidden(true),
			onLeaveBack: () => setStickyHidden(false),
		});

		return () => trigger.kill();
	}, []);

	useEffect(() => {
		if (!open) {
			return;
		}
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		document.body.setAttribute("data-modal-open", "true");
		closeRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false);
				triggerRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			document.body.removeAttribute("data-modal-open");
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	const activeProject =
		PRODUCTION_PROJECTS[activeProjectIdx] ?? PRODUCTION_PROJECTS[0];
	const activeScenario =
		ARCHITECTURE_SCENARIOS[activeArchTab] ?? ARCHITECTURE_SCENARIOS[0];

	return (
		<>
			<div
				data-testid="sticky-showreel-box"
				data-phase={open ? "expanded" : "collapsed"}
				data-sticky="true"
				className={`lg:fixed lg:right-[var(--page-margin)] lg:bottom-[var(--page-margin)] lg:z-40 lg:w-[25vw] lg:max-w-[390px] lg:min-w-[310px] lg:transition-all lg:duration-500 lg:ease-out ${
					stickyHidden && !open
						? "lg:pointer-events-none lg:translate-y-6 lg:scale-95 lg:opacity-0"
						: "lg:translate-y-0 lg:scale-100 lg:opacity-100"
				}`}
			>
				<button
					ref={triggerRef}
					type="button"
					onClick={() => setOpen(true)}
					data-cursor-marquee-text="Ver projetos ·"
					aria-label="Expandir tour interativo dos projetos reais no GitHub"
					className="group flex aspect-[16/10] w-full max-w-[380px] cursor-pointer flex-col overflow-hidden rounded-[20px] border-[3px] border-white bg-[#0D0B0A] text-left shadow-[0_24px_64px_rgba(0,0,0,0.68)] transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:max-w-none lg:rounded-[16px]"
				>
					<div className="flex h-[60%] w-full shrink-0 items-center justify-center bg-[#161311] px-2.5 py-2">
						<div className="relative aspect-[2544/926] w-full overflow-hidden rounded-[6px] border border-white/12 bg-[#0D0B0A]">
							{PRODUCTION_PROJECTS.map((project, idx) => (
								<Image
									key={project.id}
									src={project.imageSrc}
									alt={project.imageAlt}
									fill
									loading="eager"
									sizes="(max-width: 1023px) 90vw, 370px"
									priority={idx === 0}
									className={`object-contain object-center transition-opacity duration-500 group-hover:scale-[1.03] ${
										idx === previewSlide
											? "opacity-100"
											: "pointer-events-none opacity-0"
									}`}
								/>
							))}
						</div>
					</div>

					<div className="flex h-[40%] w-full items-center justify-between gap-3 border-t border-white/12 bg-[#0D0B0A] px-4 py-2.5 sm:px-5">
						<div className="min-w-0">
							<p className="truncate text-sm font-semibold tracking-[-0.02em] text-white sm:text-base">
								Projetos em produção.
							</p>
							<p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-white/70 sm:text-xs">
								<span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF0090]" />
								<span className="truncate">
									{PRODUCTION_PROJECTS.length} sistemas no ar ·
									github.com/Matheusmdr
								</span>
							</p>
						</div>
						<span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0D0B0A] transition-transform duration-300 group-hover:scale-105">
							<Play
								aria-hidden="true"
								className="ml-0.5 h-3.5 w-3.5 fill-current"
							/>
						</span>
					</div>
				</button>
			</div>

			{mounted && open && activeProject && activeScenario
				? createPortal(
						<div
							role="dialog"
							aria-modal="true"
							aria-labelledby="showreel-lightbox-title"
							className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 lg:p-8"
						>
							<button
								type="button"
								aria-label="Fechar tour de projetos"
								onClick={() => setOpen(false)}
								className="fixed inset-0 cursor-default bg-[#0D0B0A]/94 backdrop-blur-md"
							/>

							<div className="relative z-10 flex max-h-[94svh] w-full max-w-6xl flex-col overflow-y-auto rounded-[20px] border border-white/15 bg-[#0D0B0A] p-5 text-white shadow-2xl sm:p-8">
								<div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-5 lg:flex-row lg:items-center">
									<div className="min-w-0">
										<p className="font-mono text-xs text-[#FF0090]">
											github.com/Matheusmdr · Tour interativo
										</p>
										<h2
											id="showreel-lightbox-title"
											className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl lg:text-[26px]"
										>
											Portfólio técnico: entregas em produção e código no
											GitHub.
										</h2>
									</div>

									<div className="flex shrink-0 items-center justify-between gap-2 lg:justify-end">
										<div
											role="tablist"
											aria-label="Alternar visualização do lightbox"
											className="flex rounded-full border border-white/15 bg-white/[0.04] p-1"
										>
											<button
												role="tab"
												type="button"
												aria-selected={lightboxTab === "projects"}
												onClick={() => setLightboxTab("projects")}
												className={`min-h-[38px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
													lightboxTab === "projects"
														? "bg-white text-[#0D0B0A]"
														: "text-white/75 hover:text-white"
												}`}
											>
												Projetos ao vivo
											</button>
											<button
												role="tab"
												type="button"
												aria-selected={lightboxTab === "architecture"}
												onClick={() => setLightboxTab("architecture")}
												className={`min-h-[38px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
													lightboxTab === "architecture"
														? "bg-white text-[#0D0B0A]"
														: "text-white/75 hover:text-white"
												}`}
											>
												Arquitetura & Stack
											</button>
										</div>

										<button
											ref={closeRef}
											type="button"
											onClick={() => setOpen(false)}
											aria-label="Fechar tour de projetos"
											className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0D0B0A]"
										>
											<X aria-hidden="true" className="h-5 w-5" />
										</button>
									</div>
								</div>

								{lightboxTab === "projects" ? (
									<div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
										<div className="lg:col-span-7">
											<div className="flex items-center justify-center rounded-[16px] border border-white/12 bg-[#161311] p-4 sm:p-5">
												<div className="relative aspect-[2544/926] w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#0D0B0A]">
													<Image
														src={activeProject.imageSrc}
														alt={activeProject.imageAlt}
														fill
														sizes="(max-width: 1024px) 92vw, 640px"
														className="object-contain object-center"
													/>
												</div>
											</div>

											<div className="mt-4 flex flex-wrap gap-2">
												{PRODUCTION_PROJECTS.map((item, idx) => (
													<button
														key={item.id}
														type="button"
														onClick={() => setActiveProjectIdx(idx)}
														className={`min-h-[40px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
															idx === activeProjectIdx
																? "bg-[#FF0090] text-white"
																: "border border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/10 hover:text-white"
														}`}
													>
														{item.title}
													</button>
												))}
											</div>
										</div>

										<div className="flex flex-col justify-between gap-5 lg:col-span-5">
											<div>
												<p className="font-mono text-xs text-[#FF0090]">
													{activeProject.contextTag}
												</p>
												<h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
													{activeProject.title}
												</h3>
												<p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
													{activeProject.delivery}
												</p>

												<div className="mt-4 flex flex-wrap gap-1.5">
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

											<div className="space-y-4 border-t border-white/12 pt-4">
												<div className="flex flex-wrap gap-2.5">
													<a
														href={activeProject.liveUrl}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0D0B0A] transition-colors hover:bg-white/90"
													>
														<span>Visitar site ao vivo</span>
														<ExternalLink
															aria-hidden="true"
															className="h-4 w-4"
														/>
													</a>
													{activeProject.repoUrl ? (
														<a
															href={activeProject.repoUrl}
															target="_blank"
															rel="noopener noreferrer"
															className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
														>
															<Code2 aria-hidden="true" className="h-4 w-4" />
															<span>Ver código</span>
														</a>
													) : null}
												</div>

												<div>
													<p className="font-mono text-[11px] text-white/55">
														Mais código real no GitHub
													</p>
													<div className="mt-2 flex flex-wrap gap-2">
														{EXTRA_GITHUB_PROJECTS.map((extra) => (
															<a
																key={extra.name}
																href={extra.liveUrl ?? extra.repoUrl}
																target="_blank"
																rel="noopener noreferrer"
																className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs text-white/80 transition-colors hover:border-[#FF0090] hover:text-white"
															>
																<span>{extra.name}</span>
																<ArrowUpRight
																	aria-hidden="true"
																	className="h-3.5 w-3.5"
																/>
															</a>
														))}
													</div>
												</div>
											</div>
										</div>
									</div>
								) : (
									<div className="mt-6 space-y-6">
										<div
											role="tablist"
											aria-label="Cenários de arquitetura"
											className="flex flex-wrap gap-2"
										>
											{ARCHITECTURE_SCENARIOS.map((item, idx) => {
												const selected = idx === activeArchTab;
												return (
													<button
														key={item.id}
														role="tab"
														type="button"
														aria-selected={selected}
														onClick={() => setActiveArchTab(idx)}
														className={`min-h-[44px] cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors ${
															selected
																? "bg-white text-[#0D0B0A]"
																: "border border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
														}`}
													>
														{item.tabLabel}
													</button>
												);
											})}
										</div>

										<div role="tabpanel" className="space-y-6">
											<div>
												<h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
													{activeScenario.headline}
												</h3>
												<p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-white/70 sm:text-base">
													{activeScenario.summary}
												</p>
											</div>

											<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
												{activeScenario.nodes.map((node) => (
													<div
														key={node.step}
														className="rounded-[16px] border border-white/12 bg-white/[0.04] p-5"
													>
														<span className="font-mono text-sm font-semibold text-[#FF0090]">
															{node.step}
														</span>
														<p className="mt-2 text-base font-semibold text-white">
															{node.label}
														</p>
														<p className="mt-1 text-xs leading-relaxed text-white/65">
															{node.detail}
														</p>
													</div>
												))}
											</div>

											<div className="rounded-[14px] border border-[#FF0090]/35 bg-[#FF0090]/10 p-4 text-sm text-white/90">
												{activeScenario.outcome}
											</div>
										</div>
									</div>
								)}

								<div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
									<button
										type="button"
										onClick={() => {
											setOpen(false);
											document
												.getElementById("projetos")
												?.scrollIntoView({ behavior: "smooth" });
										}}
										className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
									>
										Ver vitrine completa
									</button>
									<button
										type="button"
										onClick={() => {
											setOpen(false);
											document
												.getElementById("diagnostico")
												?.scrollIntoView({ behavior: "smooth" });
										}}
										className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#B80068] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#9E0059]"
									>
										Entrar em contato
									</button>
								</div>
							</div>
						</div>,
						document.body,
					)
				: null}
		</>
	);
}
