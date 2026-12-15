"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
	email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	};

	return (
		<button
			type="button"
			onClick={handleCopy}
			aria-label={copied ? "E-mail copiado" : `Copiar e-mail ${email}`}
			className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-[#0D0B0A] transition-colors hover:bg-[#F7F7F7]"
		>
			{copied ? (
				<>
					<Check aria-hidden="true" className="h-3.5 w-3.5 text-[#047857]" />
					<span>Copiado</span>
				</>
			) : (
				<>
					<Copy aria-hidden="true" className="h-3.5 w-3.5 text-[#525252]" />
					<span>Copiar</span>
				</>
			)}
		</button>
	);
}
