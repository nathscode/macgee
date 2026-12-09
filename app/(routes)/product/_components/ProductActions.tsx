"use client";

import QuoteModal from "@/components/modals/QuoteModal";
import { CONTACT } from "@/lib/site-contact";
import { ArrowUpRight, Phone } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = "2347035846669";

function WhatsAppIcon({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
			<path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.39 9.39 0 0 1-1.44-5c0-5.2 4.23-9.43 9.43-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.02-17.45A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.28l5.68-1.49a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
		</svg>
	);
}

type Props = {
	productId: string;
	productLabel: string;
	whatsappMessage: string;
};

export default function ProductActions({ productId, productLabel, whatsappMessage }: Props) {
	const [isOpen, setIsOpen] = useState(false);
	const whatsappHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
		whatsappMessage
	)}`;

	return (
		<>
			<button
				type="button"
				onClick={() => setIsOpen(true)}
				className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
			>
				Request a quote
				<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
			</button>
			<div className="mt-3 grid grid-cols-2 gap-3">
				<a
					href={whatsappHref}
					target="_blank"
					rel="noreferrer"
					className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-sm font-semibold text-[#06381c] transition-opacity hover:opacity-90"
				>
					<WhatsAppIcon className="h-4 w-4" />
					WhatsApp
				</a>
				<a
					href={CONTACT.phones[1].href}
					className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-3 text-sm font-semibold text-[#0e132a] transition-colors hover:border-[#0e132a] hover:bg-[#0e132a] hover:text-white"
				>
					<Phone className="h-4 w-4" />
					Call us
				</a>
			</div>

			<QuoteModal
				isOpen={isOpen}
				handleClose={() => setIsOpen(false)}
				product={productLabel}
				productId={productId}
			/>
		</>
	);
}
