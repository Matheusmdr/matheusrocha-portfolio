"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import type { FaqItem } from "@/data/content";

interface FaqAccordionProps {
	items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
	const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

	return (
		<div className="divide-y divide-black/12 border-y border-black/12">
			{items.map((item) => {
				const isOpen = openId === item.id;
				const panelId = `faq-panel-${item.id}`;
				const buttonId = `faq-button-${item.id}`;

				return (
					<div key={item.id}>
						<h3>
							<button
								id={buttonId}
								type="button"
								aria-expanded={isOpen}
								aria-controls={panelId}
								onClick={() => setOpenId(isOpen ? null : item.id)}
								className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-semibold tracking-[-0.015em] text-[#0D0B0A] transition-colors hover:text-[#B80068] sm:text-lg"
							>
								<span>{item.question}</span>
								<span
									aria-hidden="true"
									className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/12 transition-transform duration-200 ${
										isOpen
											? "rotate-45 bg-[#0D0B0A] text-white"
											: "text-[#0D0B0A]"
									}`}
								>
									<Plus className="h-4 w-4" />
								</span>
							</button>
						</h3>

						<section
							id={panelId}
							aria-labelledby={buttonId}
							className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
								isOpen
									? "grid-rows-[1fr] opacity-100"
									: "grid-rows-[0fr] opacity-0"
							}`}
						>
							<div className="overflow-hidden">
								<p className="max-w-[64ch] pb-6 text-sm leading-relaxed text-[#525252] sm:text-base">
									{item.answer}
								</p>
							</div>
						</section>
					</div>
				);
			})}
		</div>
	);
}
