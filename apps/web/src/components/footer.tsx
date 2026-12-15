"use client";

import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { SITE_CONFIG } from "@/config/site";
import { getGsap } from "@/lib/gsap";
import { useTRPC } from "@/utils/trpc";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidQuickContact(raw: string): boolean {
	const trimmed = raw.trim();
	if (EMAIL_PATTERN.test(trimmed)) {
		return true;
	}
	const digits = trimmed.replace(/\D/g, "");
	if (digits.length === 10 || digits.length === 11) {
		return true;
	}
	if (
		(digits.length === 12 || digits.length === 13) &&
		digits.startsWith("55")
	) {
		return true;
	}
	return false;
}

export function Footer() {
	const trpc = useTRPC();
	const inputId = useId();
	const wrapRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLElement>(null);

	const [quickContact, setQuickContact] = useState("");
	const [feedback, setFeedback] = useState<{
		type: "success" | "error";
		message: string;
	} | null>(null);

	const submitLead = useMutation(trpc.leads.submit.mutationOptions());

	useEffect(() => {
		const wrap = wrapRef.current;
		const inner = innerRef.current;
		if (!wrap || !inner) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const { gsap } = getGsap();
		const ctx = gsap.context(() => {
			gsap.fromTo(
				inner,
				{ yPercent: -25 },
				{
					yPercent: 0,
					ease: "none",
					scrollTrigger: {
						trigger: wrap,
						start: "top bottom",
						end: "bottom bottom",
						scrub: true,
					},
				},
			);
		}, wrap);

		return () => ctx.revert();
	}, []);

	const handleQuickSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setFeedback(null);

		const trimmed = quickContact.trim();
		if (!isValidQuickContact(trimmed)) {
			setFeedback({
				type: "error",
				message: "Informe um WhatsApp com DDD ou um e-mail válido.",
			});
			return;
		}

		try {
			await submitLead.mutateAsync({
				name: "Contato rápido",
				contact: trimmed,
				primaryNeed: "Mais de uma frente (descrevo abaixo)",
				currentScenario:
					"Solicitação de retorno rápido enviada pela barra de contato do rodapé.",
				sourcePath: `${window.location.pathname || "/"}#contato-rapido`,
			});
			setQuickContact("");
			setFeedback({
				type: "success",
				message: "Contato recebido. Vou chamar você em até 1 dia útil.",
			});
		} catch {
			setFeedback({
				type: "error",
				message:
					"Falha de conexão ao enviar. Tente novamente ou use o formulário acima.",
			});
		}
	};

	return (
		<div
			ref={wrapRef}
			data-theme-section="dark"
			className="footer-wrap overflow-hidden bg-[#0D0B0A]"
		>
			<footer
				ref={innerRef}
				id="contato-rapido"
				data-footer-parallax-inner=""
				className="relative flex min-h-svh flex-col justify-between bg-[#0D0B0A] px-[var(--page-margin)] pt-[calc(var(--header-height)+3rem)] pb-10 text-white will-change-transform lg:pt-[calc(var(--header-height)+4rem)] lg:pb-12"
			>
				<div>
					<p className="type-display-2xl text-white">Tchau.</p>
				</div>

				<div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
					<nav
						aria-label="Links principais do rodapé"
						className="flex flex-col gap-1 lg:col-span-3"
					>
						{[
							{ href: "/#projetos", label: "Projetos." },
							{ href: "/#solucoes", label: "Especialidades." },
							{ href: "/#metodo", label: "Trajetória." },
							{ href: "/#sobre", label: "Sobre." },
							{ href: "/#faq", label: "FAQ." },
						].map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="inline-flex min-h-[44px] items-center text-xl font-semibold tracking-[-0.02em] text-white transition-colors hover:text-[#FF0090] sm:text-2xl"
							>
								{link.label}
							</a>
						))}
					</nav>

					<nav
						aria-label="Links de contato e redes"
						className="flex flex-col gap-1 lg:col-span-3"
					>
						<a
							href="/#diagnostico"
							className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/80 transition-colors hover:text-white"
						>
							Contato.
						</a>
						<a
							href={SITE_CONFIG.github}
							target="_blank"
							rel="me noopener noreferrer"
							className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/80 transition-colors hover:text-white"
						>
							GitHub.
						</a>
						<a
							href={SITE_CONFIG.linkedin}
							target="_blank"
							rel="me noopener noreferrer"
							className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/80 transition-colors hover:text-white"
						>
							LinkedIn.
						</a>
						<a
							href={`mailto:${SITE_CONFIG.email}`}
							className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/80 transition-colors hover:text-white"
						>
							E-mail.
						</a>
						<Link
							href="/privacidade"
							className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/80 transition-colors hover:text-white"
						>
							Privacidade.
						</Link>
					</nav>

					<div className="lg:col-span-6">
						<h2 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
							Mande uma mensagem direta.
						</h2>
						<p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-white/70">
							Deixe seu WhatsApp ou e-mail para conversarmos sobre vagas,
							produtos ou projetos.
						</p>

						<form onSubmit={handleQuickSubmit} noValidate className="mt-5">
							<label htmlFor={inputId} className="sr-only">
								Seu WhatsApp com DDD ou e-mail
							</label>
							<div className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-6">
								<input
									id={inputId}
									type="text"
									value={quickContact}
									onChange={(e) => {
										setQuickContact(e.target.value);
										if (feedback) {
											setFeedback(null);
										}
									}}
									placeholder="Seu WhatsApp com DDD ou e-mail"
									className="min-h-[44px] w-full bg-transparent text-sm text-[#0D0B0A] placeholder:text-[#525252] focus:outline-none sm:text-[15px]"
								/>
								<button
									type="submit"
									disabled={submitLead.isPending}
									aria-label="Enviar contato rápido"
									className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FF0090] text-white transition-colors hover:bg-[#D9007B] disabled:opacity-70"
								>
									{submitLead.isPending ? (
										<span
											aria-hidden="true"
											className="inline-flex animate-spin"
										>
											<Loader2 className="h-5 w-5" />
										</span>
									) : feedback?.type === "success" ? (
										<Check aria-hidden="true" className="h-5 w-5" />
									) : (
										<ArrowRight aria-hidden="true" className="h-5 w-5" />
									)}
								</button>
							</div>

							{feedback ? (
								<p
									role={feedback.type === "error" ? "alert" : "status"}
									aria-live="polite"
									className={`mt-2.5 text-xs font-medium ${
										feedback.type === "success"
											? "text-emerald-400"
											: "text-[#FF7AC6]"
									}`}
								>
									{feedback.message}
								</p>
							) : null}

							<p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-xs text-white/60">
								<span>Uso exclusivo para retorno técnico. Zero spam.</span>
								<Link
									href="/privacidade"
									className="inline-flex min-h-[44px] items-center underline transition-colors hover:text-white"
								>
									Privacidade.
								</Link>
							</p>
						</form>
					</div>
				</div>

				<div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:items-center lg:mt-20">
					<p>
						© 2026 {SITE_CONFIG.legalName} · {SITE_CONFIG.city},{" "}
						{SITE_CONFIG.region} · Brasil
					</p>
					<div className="flex items-center gap-4">
						<Link
							href="/privacidade"
							className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1 transition-colors hover:text-white"
						>
							Privacidade.
						</Link>
						<a
							href="/llms.txt"
							className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1 transition-colors hover:text-white"
						>
							llms.txt
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
}
