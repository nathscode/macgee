import { getPrerenderSlugs, getProductBySlug } from "@/lib/data/products";
import Wrapper from "@/components/layout/wrapper";
import { CONTACT, MAPS_URL } from "@/lib/site-contact";
import { cn, formatNumber, formatPrice } from "@/lib/utils";
import { ArrowLeft, Check, ChevronRight, MapPin, ShieldCheck, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductActions from "./ProductActions";
import ProductGallery from "./ProductGallery";

/** Cached ("use cache"), so generateMetadata and the page share one read. */
const getProduct = getProductBySlug;

/**
 * Prerender the newest listings at build time. Any other slug renders on its
 * first visit and is then served from cache until a product write expires it.
 * Must return at least one entry under Cache Components.
 */
export async function productStaticParams() {
	try {
		const slugs = await getPrerenderSlugs();
		if (slugs.length) return slugs;
	} catch (error) {
		console.error("[PRODUCT_STATIC_PARAMS]", error);
	}
	return [{ slug: "placeholder" }];
}

export async function productMetadata(slug: string, basePath: string): Promise<Metadata> {
	const product = await getProduct(slug);
	if (!product) return { title: "Equipment not found" };
	const image = product.medias?.[0]?.url;
	const description =
		product.description?.trim() ||
		[product.manufacturer, product.model, product.year].filter(Boolean).join(" · ");
	return {
		title: product.title,
		description,
		openGraph: {
			title: product.title,
			description,
			url: `https://macgeeequipment.com${basePath}/${product.slug}`,
			siteName: "Macgeeequipment",
			images: image ? [{ url: image, width: 1200, height: 900 }] : undefined,
		},
	};
}

const prettify = (value?: string | null) =>
	value ? value.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : "";

const conditionClasses = (condition?: string | null) => {
	const value = (condition ?? "").toUpperCase();
	if (value.includes("NEW")) return "bg-emerald-500 text-white";
	if (value.includes("USED")) return "bg-amber-400 text-[#241a00]";
	return "bg-[#0e132a] text-white";
};

const orDash = (value?: string | number | null) =>
	value === null || value === undefined || value === "" || value === 0
		? "Not specified"
		: String(value);

export default async function ProductDetail({ slug }: { slug: string }) {
	const product = await getProduct(slug);
	if (!product) notFound();

	const isTruck = product.productType === "TRUCK";
	const title = product.title?.trim() || "Untitled equipment";
	const price = Number(product.price ?? 0);
	const images = (product.medias ?? [])
		.map((media) => media.url)
		.filter((url): url is string => !!url);
	const inStock = (product.currentStock ?? 0) > 0;

	// The three facts a buyer scans for first, right under the title.
	const keyFacts = isTruck
		? [
				{ label: "Year", value: product.year?.trim() || "—" },
				{ label: "Model", value: product.model?.trim() || "—" },
				{
					label: "Hours",
					value: product.hours ? formatNumber(product.hours) : "—",
				},
			]
		: [
				{ label: "Part no.", value: product.model?.trim() || "—" },
				{ label: "Brand", value: product.manufacturer?.trim() || "—" },
				{ label: "In stock", value: formatNumber(product.currentStock ?? 0) },
			];

	const specs: { label: string; value: string }[] = [
		{ label: "Manufacturer", value: orDash(product.manufacturer) },
		{ label: isTruck ? "Model" : "Part number", value: orDash(product.model) },
		{ label: "Condition", value: orDash(prettify(product.condition)) },
		{ label: "Category", value: orDash(prettify(product.category)) },
		...(isTruck
			? [
					{ label: "Year", value: orDash(product.year) },
					{
						label: "Operating hours",
						value: product.hours ? formatNumber(product.hours) : "Not specified",
					},
				]
			: []),
		{ label: "Units in stock", value: formatNumber(product.currentStock ?? 0) },
		{ label: "Stock reference", value: orDash(product.sku) },
	];

	const features = isTruck
		? [
				{ label: "Bucket", included: product.isBucket },
				{ label: "Exterior attachments", included: product.isExterior },
				{ label: "ROPS cab", included: product.isRops },
			]
		: [];

	const description =
		product.description?.trim() ||
		`${title}${product.year ? `, ${product.year}` : ""}${product.model ? `, model ${product.model}` : ""}.`;

	const productLabel = isTruck
		? `${title} (${product.year ?? "—"}) - ${product.category ?? product.manufacturer ?? ""}`
		: `${title} - ${product.manufacturer ?? ""}`;
	const whatsappMessage = `Hello MacGee, I'm interested in: ${title}${
		product.model ? `, model ${product.model}` : ""
	}${product.year ? `, ${product.year}` : ""}. https://macgeeequipment.com/inventory/${product.slug}`;

	return (
		<Wrapper>
			<main className="bg-white pb-20 pt-6 sm:pb-28 sm:pt-8">
				<div className="content-wrapper">
					{/* Breadcrumb */}
					<nav aria-label="Breadcrumb" className="mb-6">
						<ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-sm text-neutral-500">
							<li>
								<Link
									href="/inventory"
									className="inline-flex items-center gap-1.5 font-semibold text-[#0e132a] transition-colors hover:text-brand"
								>
									<ArrowLeft className="h-4 w-4" />
									Inventory
								</Link>
							</li>
							{product.category ? (
								<>
									<li aria-hidden>
										<ChevronRight className="h-3.5 w-3.5" />
									</li>
									<li>{prettify(product.category)}</li>
								</>
							) : null}
							<li aria-hidden>
								<ChevronRight className="h-3.5 w-3.5" />
							</li>
							<li aria-current="page" className="max-w-[16rem] truncate text-neutral-700">
								{title}
							</li>
						</ol>
					</nav>

					<div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
						{/* 1. Photos */}
						<ProductGallery images={images} title={title} />

						{/* 2. Decision panel: what it is, what it costs, how to get it */}
						<div className="lg:sticky lg:top-24 lg:self-start">
							<div className="flex flex-wrap items-center gap-2">
								{product.condition ? (
									<span
										className={cn(
											"rounded-full px-3 py-1 text-xs font-semibold",
											conditionClasses(product.condition)
										)}
									>
										{prettify(product.condition)}
									</span>
								) : null}
								<span
									className={cn(
										"inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
										inStock
											? "bg-emerald-50 text-emerald-700"
											: "bg-neutral-100 text-neutral-600"
									)}
								>
									<span
										className={cn(
											"h-1.5 w-1.5 rounded-full",
											inStock ? "bg-emerald-500" : "bg-neutral-400"
										)}
									/>
									{inStock ? "Available now" : "Out of stock"}
								</span>
							</div>

							<p className="m-0 mt-5 text-sm font-semibold text-brand">
								{product.manufacturer?.trim() || "MacGee"}
							</p>
							<h1 className="m-0 mt-1 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-[#0e132a] [font-variation-settings:'wdth'_108] sm:text-4xl">
								{title}
							</h1>

							<dl className="m-0 mt-6 grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl border border-neutral-200">
								{keyFacts.map((fact) => (
									<div key={fact.label} className="flex flex-col-reverse px-4 py-3">
										<dt className="mt-0.5 text-xs font-normal text-neutral-500">{fact.label}</dt>
										<dd className="m-0 break-words text-sm font-semibold leading-snug tabular-nums text-[#0e132a] sm:text-base">
											{fact.value}
										</dd>
									</div>
								))}
							</dl>

							<div className="mt-6 border-t border-neutral-200 pt-6">
								<p className="m-0 text-xs font-normal text-neutral-500">Price</p>
								<p className="m-0 mt-1 text-2xl font-bold tabular-nums text-[#0e132a] sm:text-3xl">
									{price > 0 ? formatPrice(price) : "Price on request"}
								</p>
								{price <= 0 ? (
									<p className="m-0 mt-1 text-sm font-normal text-neutral-500">
										Request a quote and our team will send current pricing and
										availability.
									</p>
								) : null}
							</div>

							<div className="mt-6">
								<ProductActions
									productId={product.id}
									productLabel={productLabel}
									whatsappMessage={whatsappMessage}
								/>
							</div>

							<div className="mt-6 space-y-4 rounded-2xl bg-[#f4f5f7] p-5">
								<div className="flex gap-3">
									<ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0e132a]" />
									<p className="m-0 text-sm font-normal leading-6 text-neutral-600">
										<span className="font-semibold text-[#0e132a]">
											Inspect before you buy.
										</span>{" "}
										Visit the yard to see it in person, or ask for more photos and
										a condition report.
									</p>
								</div>
								<a
									href={MAPS_URL}
									target="_blank"
									rel="noreferrer"
									className="flex gap-3 text-sm leading-6 text-neutral-600 transition-colors hover:text-[#0e132a]"
								>
									<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0e132a]" />
									<span>
										{CONTACT.address.line}, {CONTACT.address.city}
										<span className="block font-semibold text-brand">Get directions</span>
									</span>
								</a>
							</div>
						</div>
					</div>

					{/* 3. Details for buyers who want to dig in */}
					<div className="mt-16 grid gap-12 border-t border-neutral-200 pt-12 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
						<section aria-labelledby="specs-heading">
							<h2
								id="specs-heading"
								className="m-0 text-2xl font-bold tracking-tight text-[#0e132a]"
							>
								Specifications
							</h2>
							<dl className="m-0 mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
								{specs.map((spec) => (
									<div
										key={spec.label}
										className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-3.5 text-sm"
									>
										<dt className="font-normal text-neutral-500">{spec.label}</dt>
										<dd
											className={cn(
												"m-0 font-semibold",
												spec.value === "Not specified"
													? "font-normal text-neutral-400"
													: "text-[#0e132a]"
											)}
										>
											{spec.value}
										</dd>
									</div>
								))}
							</dl>

							{features.length ? (
								<>
									<h3 className="m-0 mt-10 text-base font-semibold text-[#0e132a]">
										Included with this machine
									</h3>
									<ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-3">
										{features.map((feature) => (
											<li
												key={feature.label}
												className={cn(
													"flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm",
													feature.included
														? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-800"
														: "border-neutral-200 text-neutral-500"
												)}
											>
												{feature.included ? (
													<Check className="h-4 w-4 shrink-0" />
												) : (
													<X className="h-4 w-4 shrink-0 text-neutral-400" />
												)}
												{feature.label}
											</li>
										))}
									</ul>
								</>
							) : null}
						</section>

						<section aria-labelledby="description-heading">
							<h2
								id="description-heading"
								className="m-0 text-2xl font-bold tracking-tight text-[#0e132a]"
							>
								Description
							</h2>
							<p className="m-0 mt-6 whitespace-pre-line text-base font-normal leading-8 text-neutral-600">
								{/* Descriptions typed in ALL CAPS read as shouting; sentence-case them. */}
								{description === description.toUpperCase()
									? description.charAt(0) + description.slice(1).toLowerCase()
									: description}
							</p>
							<p className="m-0 mt-6 text-sm font-normal text-neutral-500">
								Questions about this {isTruck ? "machine" : "part"}? Call{" "}
								<a
									href={CONTACT.phones[1].href}
									className="font-semibold text-[#0e132a] underline decoration-neutral-300 underline-offset-4 hover:decoration-brand"
								>
									{CONTACT.phones[1].label}
								</a>{" "}
								({CONTACT.hours}).
							</p>
						</section>
					</div>
				</div>
			</main>
		</Wrapper>
	);
}
