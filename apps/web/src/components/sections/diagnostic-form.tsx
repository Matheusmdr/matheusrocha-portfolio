"use client";

import type { LeadPrimaryNeed } from "@site-servicos/db";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, Loader2, Paperclip, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { PORTFOLIO_CONTACT_TOPICS } from "@/data/content";
import { useTRPC } from "@/utils/trpc";

type AllowedUploadMime =
	| "image/webp"
	| "image/png"
	| "image/jpeg"
	| "image/avif"
	| "image/svg+xml"
	| "application/pdf";

const ALLOWED_MIME_SET = new Set<string>([
	"image/webp",
	"image/png",
	"image/jpeg",
	"image/avif",
	"image/svg+xml",
	"application/pdf",
]);

interface FormValues {
	name: string;
	company: string;
	contact: string;
	primaryNeed: LeadPrimaryNeed | "";
	currentScenario: string;
	websiteUrl: string;
}

type FieldErrors = Partial<Record<keyof FormValues | "attachment", string>>;

const INITIAL_VALUES: FormValues = {
	name: "",
	company: "",
	contact: "",
	primaryNeed: "",
	currentScenario: "",
	websiteUrl: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidContact(raw: string): boolean {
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

function validateForm(values: FormValues): FieldErrors {
	const errors: FieldErrors = {};

	if (values.name.trim().length < 2) {
		errors.name = "Informe seu nome.";
	}

	if (values.contact.trim().length === 0 || !isValidContact(values.contact)) {
		errors.contact = "Informe um WhatsApp com DDD ou um e-mail válido.";
	}

	if (!values.primaryNeed) {
		errors.primaryNeed = "Escolha o assunto principal.";
	}

	if (values.currentScenario.trim().length < 15) {
		errors.currentScenario = "Escreva uma mensagem curta de contexto.";
	}

	return errors;
}

export function DiagnosticForm() {
	const trpc = useTRPC();
	const formId = useId();

	const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
	const [errors, setErrors] = useState<FieldErrors>({});
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [submitted, setSubmitted] = useState(false);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [isUploading, setIsUploading] = useState(false);
	const [isNearForm, setIsNearForm] = useState(false);

	const formRef = useRef<HTMLFormElement>(null);
	const nameRef = useRef<HTMLInputElement>(null);
	const contactRef = useRef<HTMLInputElement>(null);
	const primaryNeedRef = useRef<HTMLSelectElement>(null);
	const currentScenarioRef = useRef<HTMLTextAreaElement>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		const el = formRef.current;
		if (!el || typeof IntersectionObserver === "undefined") {
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					setIsNearForm(true);
					observer.disconnect();
				}
			},
			{ rootMargin: "240px" },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	const mediaStatus = useQuery({
		...trpc.media.status.queryOptions(),
		enabled: isNearForm,
		retry: false,
		refetchOnWindowFocus: false,
		meta: { silent: true },
	});
	const createUploadUrl = useMutation(
		trpc.media.createUploadUrl.mutationOptions(),
	);
	const registerAsset = useMutation(trpc.media.registerAsset.mutationOptions());
	const submitLead = useMutation(trpc.leads.submit.mutationOptions());

	const isSubmitting = isUploading || submitLead.isPending;

	const updateField = <K extends keyof FormValues>(
		field: K,
		nextValue: FormValues[K],
	) => {
		setValues((prev) => ({ ...prev, [field]: nextValue }));
		if (errors[field]) {
			setErrors((prev) => {
				const copy = { ...prev };
				delete copy[field];
				return copy;
			});
		}
		if (submitError) {
			setSubmitError(null);
		}
	};

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0] ?? null;
		if (!file) {
			setSelectedFile(null);
			return;
		}

		const maxSize = mediaStatus.data?.maxFileSizeBytes ?? 10 * 1024 * 1024;
		if (!ALLOWED_MIME_SET.has(file.type) || file.size > maxSize) {
			setErrors((prev) => ({
				...prev,
				attachment:
					"Não foi possível anexar este arquivo. Use PDF, PNG, JPG ou WEBP até 10 MB.",
			}));
			event.target.value = "";
			return;
		}

		setErrors((prev) => {
			const copy = { ...prev };
			delete copy.attachment;
			return copy;
		});
		setSelectedFile(file);
	};

	const clearFile = () => {
		setSelectedFile(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	const focusFirstError = (fieldErrors: FieldErrors) => {
		if (fieldErrors.name) {
			nameRef.current?.focus();
		} else if (fieldErrors.contact) {
			contactRef.current?.focus();
		} else if (fieldErrors.primaryNeed) {
			primaryNeedRef.current?.focus();
		} else if (fieldErrors.currentScenario) {
			currentScenarioRef.current?.focus();
		}
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setSubmitError(null);

		const validationErrors = validateForm(values);
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			focusFirstError(validationErrors);
			return;
		}

		if (!values.primaryNeed) {
			return;
		}

		try {
			let attachmentMediaId: string | undefined;

			if (selectedFile && mediaStatus.data?.configured) {
				setIsUploading(true);
				try {
					const mimeType = selectedFile.type as AllowedUploadMime;
					const upload = await createUploadUrl.mutateAsync({
						fileName: selectedFile.name,
						mimeType,
						sizeBytes: selectedFile.size,
						kind: "briefing-attachment",
					});

					const putResponse = await fetch(upload.signedUrl, {
						method: "PUT",
						headers: {
							"Content-Type": mimeType,
						},
						body: selectedFile,
					});

					if (!putResponse.ok) {
						throw new Error("Upload falhou.");
					}

					const registered = await registerAsset.mutateAsync({
						bucket: upload.bucket,
						storagePath: upload.path,
						fileName: selectedFile.name,
						mimeType,
						sizeBytes: selectedFile.size,
						kind: "briefing-attachment",
						visibility: "private",
					});

					attachmentMediaId = registered.asset.id;
				} finally {
					setIsUploading(false);
				}
			}

			const searchParams = new URLSearchParams(window.location.search);

			await submitLead.mutateAsync({
				name: values.name.trim(),
				company: values.company.trim() || undefined,
				contact: values.contact.trim(),
				primaryNeed: values.primaryNeed,
				currentScenario: values.currentScenario.trim(),
				websiteUrl: values.websiteUrl.trim() || undefined,
				attachmentMediaId,
				sourcePath: window.location.pathname || "/",
				utmSource: searchParams.get("utm_source") ?? undefined,
				utmMedium: searchParams.get("utm_medium") ?? undefined,
				utmCampaign: searchParams.get("utm_campaign") ?? undefined,
			});

			setSubmitted(true);
			setValues(INITIAL_VALUES);
			clearFile();
			setErrors({});
		} catch (error) {
			const maybeTooMany =
				error instanceof Error &&
				error.message.toLowerCase().includes("too_many");
			if (maybeTooMany) {
				setSubmitError(
					"Já recebemos um pedido recente deste navegador. Aguarde alguns minutos caso precise complementar alguma informação.",
				);
			} else {
				setSubmitError(
					"Falha de conexão ao enviar. Seus dados continuam aqui: tente novamente em instantes.",
				);
			}
		}
	};

	if (submitted) {
		return (
			<div
				aria-live="polite"
				className="rounded-[20px] border border-black/10 bg-[#F7F7F7] p-7 sm:p-10"
			>
				<div className="flex items-start gap-3.5">
					<CheckCircle2
						aria-hidden="true"
						className="mt-0.5 h-6 w-6 shrink-0 text-[#047857]"
					/>
					<div>
						<p className="font-mono text-xs text-[#047857]">
							Mensagem registrada
						</p>
						<h3 className="font-display mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#0D0B0A]">
							Recebi sua mensagem.
						</h3>
						<p className="mt-2 max-w-[52ch] text-base leading-relaxed text-[#525252]">
							Obrigado pelo contato. Vou analisar os detalhes e responder pelo
							canal informado em até 1 dia útil.
						</p>
						<button
							type="button"
							onClick={() => setSubmitted(false)}
							className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#0D0B0A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0D0B0A]/85"
						>
							Enviar nova mensagem
						</button>
					</div>
				</div>
			</div>
		);
	}

	const inputBaseClass =
		"min-h-[48px] w-full rounded-[12px] border border-black/15 bg-white px-4 py-3 text-[15px] text-[#0D0B0A] placeholder:text-[#737373] transition-colors duration-150 hover:border-black/35 focus-visible:border-[#0D0B0A]";

	return (
		<form
			ref={formRef}
			onSubmit={handleSubmit}
			noValidate
			className="space-y-5 rounded-[20px] bg-[#F7F7F7] p-6 sm:p-8 lg:p-10"
		>
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<div>
					<label
						htmlFor={`${formId}-name`}
						className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
					>
						Nome <span className="text-[#B80068]">*</span>
					</label>
					<input
						ref={nameRef}
						id={`${formId}-name`}
						name="name"
						type="text"
						autoComplete="name"
						required
						value={values.name}
						onChange={(e) => updateField("name", e.target.value)}
						placeholder="Seu nome"
						aria-invalid={Boolean(errors.name)}
						aria-describedby={errors.name ? `${formId}-name-error` : undefined}
						className={inputBaseClass}
					/>
					{errors.name ? (
						<p
							id={`${formId}-name-error`}
							className="mt-1.5 text-xs font-medium text-[#DC2626]"
						>
							{errors.name}
						</p>
					) : null}
				</div>

				<div>
					<label
						htmlFor={`${formId}-company`}
						className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
					>
						Empresa ou time
					</label>
					<input
						id={`${formId}-company`}
						name="company"
						type="text"
						autoComplete="organization"
						value={values.company}
						onChange={(e) => updateField("company", e.target.value)}
						placeholder="Empresa, recrutamento ou projeto (opcional)"
						className={inputBaseClass}
					/>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<div>
					<label
						htmlFor={`${formId}-contact`}
						className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
					>
						WhatsApp ou e-mail <span className="text-[#B80068]">*</span>
					</label>
					<input
						ref={contactRef}
						id={`${formId}-contact`}
						name="contact"
						type="text"
						autoComplete="on"
						spellCheck={false}
						required
						value={values.contact}
						onChange={(e) => updateField("contact", e.target.value)}
						placeholder="(18) 99999-0000 ou voce@empresa.com.br"
						aria-invalid={Boolean(errors.contact)}
						aria-describedby={
							errors.contact ? `${formId}-contact-error` : undefined
						}
						className={inputBaseClass}
					/>
					{errors.contact ? (
						<p
							id={`${formId}-contact-error`}
							className="mt-1.5 text-xs font-medium text-[#DC2626]"
						>
							{errors.contact}
						</p>
					) : null}
				</div>

				<div>
					<label
						htmlFor={`${formId}-website`}
						className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
					>
						Site ou LinkedIn (opcional)
					</label>
					<input
						id={`${formId}-website`}
						name="websiteUrl"
						type="text"
						autoComplete="off"
						spellCheck={false}
						value={values.websiteUrl}
						onChange={(e) => updateField("websiteUrl", e.target.value)}
						placeholder="empresa.com.br ou linkedin.com/in/..."
						className={inputBaseClass}
					/>
				</div>
			</div>

			<div>
				<label
					htmlFor={`${formId}-need`}
					className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
				>
					Assunto <span className="text-[#B80068]">*</span>
				</label>
				<select
					ref={primaryNeedRef}
					id={`${formId}-need`}
					name="primaryNeed"
					required
					value={values.primaryNeed}
					onChange={(e) =>
						updateField("primaryNeed", e.target.value as LeadPrimaryNeed | "")
					}
					aria-invalid={Boolean(errors.primaryNeed)}
					aria-describedby={
						errors.primaryNeed ? `${formId}-need-error` : undefined
					}
					className={`${inputBaseClass} cursor-pointer`}
				>
					<option value="">Selecione o assunto</option>
					{PORTFOLIO_CONTACT_TOPICS.map((topic) => (
						<option key={topic.label} value={topic.value}>
							{topic.label}
						</option>
					))}
				</select>
				{errors.primaryNeed ? (
					<p
						id={`${formId}-need-error`}
						className="mt-1.5 text-xs font-medium text-[#DC2626]"
					>
						{errors.primaryNeed}
					</p>
				) : null}
			</div>

			<div>
				<label
					htmlFor={`${formId}-scenario`}
					className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
				>
					Mensagem <span className="text-[#B80068]">*</span>
				</label>
				<textarea
					ref={currentScenarioRef}
					id={`${formId}-scenario`}
					name="currentScenario"
					rows={4}
					required
					value={values.currentScenario}
					onChange={(e) => updateField("currentScenario", e.target.value)}
					placeholder="Conte sobre a vaga, time, desafio técnico ou projeto."
					aria-invalid={Boolean(errors.currentScenario)}
					aria-describedby={
						errors.currentScenario ? `${formId}-scenario-error` : undefined
					}
					className="w-full rounded-[12px] border border-black/15 bg-white px-4 py-3 text-[15px] leading-relaxed text-[#0D0B0A] transition-colors duration-150 placeholder:text-[#737373] hover:border-black/35 focus-visible:border-[#0D0B0A]"
				/>
				{errors.currentScenario ? (
					<p
						id={`${formId}-scenario-error`}
						className="mt-1.5 text-xs font-medium text-[#DC2626]"
					>
						{errors.currentScenario}
					</p>
				) : null}
			</div>

			{mediaStatus.data?.configured ? (
				<div>
					<label
						htmlFor={`${formId}-attachment`}
						className="mb-1.5 block text-sm font-semibold text-[#0D0B0A]"
					>
						Anexo opcional
					</label>
					<div className="flex flex-wrap items-center gap-3">
						<label
							htmlFor={`${formId}-attachment`}
							className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2 text-sm font-semibold text-[#0D0B0A] transition-colors hover:bg-[#F5F5F4]"
						>
							<Paperclip
								aria-hidden="true"
								className="h-4 w-4 text-[#525252]"
							/>
							<span>
								{isUploading
									? "Enviando arquivo..."
									: selectedFile
										? "Arquivo anexado"
										: "Anexar arquivo (opcional)"}
							</span>
						</label>
						<input
							ref={fileInputRef}
							id={`${formId}-attachment`}
							type="file"
							accept="application/pdf,image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
							onChange={handleFileChange}
							className="sr-only"
						/>
						{selectedFile ? (
							<div className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-3.5 py-1 text-xs text-[#0D0B0A]">
								<span className="max-w-[200px] truncate">
									{selectedFile.name}
								</span>
								<button
									type="button"
									onClick={clearFile}
									aria-label="Remover arquivo selecionado"
									className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#525252] hover:bg-black/5 hover:text-[#0D0B0A]"
								>
									<X aria-hidden="true" className="h-3.5 w-3.5" />
								</button>
							</div>
						) : null}
					</div>
					{errors.attachment ? (
						<p className="mt-1.5 text-xs font-medium text-[#DC2626]">
							{errors.attachment}
						</p>
					) : null}
				</div>
			) : null}

			{submitError ? (
				<div
					role="alert"
					aria-live="polite"
					className="flex items-start gap-2.5 rounded-[12px] border border-[#DC2626]/30 bg-[#DC2626]/10 p-4 text-sm text-[#DC2626]"
				>
					<AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
					<p>{submitError}</p>
				</div>
			) : null}

			<div className="pt-2">
				<button
					type="submit"
					disabled={isSubmitting}
					className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0D0B0A] px-8 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#0D0B0A]/85 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
				>
					{isSubmitting ? (
						<>
							<span aria-hidden="true" className="inline-flex animate-spin">
								<Loader2 className="h-4 w-4" />
							</span>
							<span>Enviando...</span>
						</>
					) : (
						<span>Enviar mensagem</span>
					)}
				</button>

				<p className="mt-3 text-xs leading-relaxed text-[#525252]">
					Seus dados servem apenas para análise técnica e retorno. Zero spam.
				</p>
			</div>
		</form>
	);
}
