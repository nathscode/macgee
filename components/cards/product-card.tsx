"use client";

import { cn, formatNumber, formatPrice } from "@/lib/utils";
import { ProductWithOutUser } from "@/types";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "@/components/ui/smart-image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import QuoteModal from "../modals/QuoteModal";

type Props = {
	inventory: ProductWithOutUser;
};

const FALLBACK_IMAGE = "/placeholder-image.png";

const conditionClasses = (condition?: string | null) => {
	const value = (condition ?? "").toUpperCase();

	if (value.includes("NEW")) return "bg-emerald-500 text-white";
	if (value.includes("USED")) return "bg-amber-400 text-[#241a00]";
	return "bg-[#0e132a] text-white";
};

const prettify = (value?: string | null) => {
	if (!value) return "";
	return value
		.toLowerCase()
		.replace(/\b\w/g, (character) => character.toUpperCase());
};

const ProductCard = ({ inventory }: Props) => {
	const [isOpen, setIsOpen] = useState(false);
	const initialSrc = inventory.medias?.[0]?.url || FALLBACK_IMAGE;

	const [imgSrc, setImgSrc] = useState<string>(initialSrc);

	useEffect(() => {
		setImgSrc(inventory.medias?.[0]?.url || FALLBACK_IMAGE);
	}, [inventory]);

	const handleClose = useCallback(() => {
		setIsOpen(false);
	}, []);

	const handleClick = useCallback((e: React.MouseEvent) => {
		e.preventDefault();
		setIsOpen(true);
	}, []);

	const title = inventory.title?.trim() || "Untitled equipment";
	const price = Number(inventory.price ?? 0);
	const productDetails = `${title} (${inventory.year}) - ${inventory.category}`;
	const href = `/inventory/${inventory.slug}`;

	return (
		<>
			<motion.li
				initial={{ opacity: 0, y: 28 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.15 }}
				transition={{ duration: 0.45, ease: "easeOut" }}
				className="group relative flex h-full w-full list-none flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-neutral-300 hover:shadow-[0_28px_60px_-32px_rgba(14,19,42,0.5)]"
			>
				<Link
					href={href}
					className="relative block aspect-[4/3] w-full overflow-hidden bg-neutral-100"
				>
					{inventory.condition ? (
						<span
							className={cn(
								"absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] shadow-sm",
								conditionClasses(inventory.condition)
							)}
						>
							{inventory.condition}
						</span>
					) : null}

					{inventory.category ? (
						<span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0e132a] backdrop-blur">
							{prettify(inventory.category)}
						</span>
					) : null}

					<SmartImage
						src={imgSrc}
						alt={title}
						fill
						sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
						wrapperClassName="absolute inset-0"
						className="object-cover group-hover:scale-105"
					/>

					<span
						aria-hidden
						className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e132a]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					/>
				</Link>

				<div className="flex flex-1 flex-col p-5">
					<div className="flex items-center gap-2">
						<span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
							{inventory.manufacturer?.trim() || "MacGee"}
						</span>
						<span className="h-px flex-1 bg-neutral-200" />
					</div>

					<Link
						href={href}
						className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-[#0e132a] transition-colors group-hover:text-brand"
					>
						{title}
					</Link>

					<dl className="mt-4 grid grid-cols-3 divide-x divide-neutral-200 overflow-hidden rounded-xl bg-neutral-50 py-3">
						<div className="px-2 text-center">
							<dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
								Model
							</dt>
							<dd className="mt-1 truncate text-xs font-bold text-[#0e132a]">
								{inventory.model?.trim() || "—"}
							</dd>
						</div>
						<div className="px-2 text-center">
							<dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
								In stock
							</dt>
							<dd className="mt-1 text-xs font-bold text-[#0e132a]">
								{formatNumber(inventory.currentStock ?? 0)}
							</dd>
						</div>
						<div className="px-2 text-center">
							<dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
								Year
							</dt>
							<dd className="mt-1 text-xs font-bold text-[#0e132a]">
								{inventory.year?.trim() || "—"}
							</dd>
						</div>
					</dl>

					<div className="mt-auto flex items-end justify-between gap-3 pt-5">
						<div className="min-w-0">
							<p className="m-0 text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
								Price
							</p>
							<p className="m-0 mt-0.5 truncate text-sm font-bold text-[#0e132a]">
								{price > 0 ? formatPrice(price) : "Price on request"}
							</p>
						</div>

						<button
							type="button"
							onClick={handleClick}
							style={{ cursor: "pointer" }}
							className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-transform hover:scale-[1.04] active:scale-95"
						>
							Get quote
							<ArrowUpRight className="h-3.5 w-3.5" />
						</button>
					</div>
				</div>
			</motion.li>

			<QuoteModal
				isOpen={isOpen}
				handleClose={handleClose}
				product={productDetails}
				productId={inventory.id}
			/>
		</>
	);
};

export default ProductCard;
