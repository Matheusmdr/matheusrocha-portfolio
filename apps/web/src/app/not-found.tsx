import Link from "next/link";

export default function NotFound() {
	return (
		<main
			id="conteudo-principal"
			data-theme-section="light"
			className="flex flex-1 flex-col items-start justify-center bg-white px-[var(--page-margin)] pt-[calc(var(--header-height)+4rem)] pb-24 text-[#0D0B0A]"
		>
			<p className="font-mono text-sm font-semibold text-[#B80068]">404</p>
			<h1 className="type-display-l mt-3 text-[#0D0B0A]">
				Página não encontrada.
			</h1>
			<p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#525252] sm:text-lg">
				O endereço mudou ou não existe mais.
			</p>
			<Link
				href="/"
				className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0D0B0A] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#0D0B0A]/85"
			>
				Voltar ao início
			</Link>
		</main>
	);
}
