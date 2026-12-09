"use client";

import type { ProductWithOutUser } from "@/types";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import {
	CategoryFilter,
	InventoryEmpty,
	InventoryGrid,
	InventoryHeading,
	InventoryLink,
	InventoryTabList,
	InventoryTab,
} from "@/components/inventory/inventory-ui";
import { useMemo, useState } from "react";
import PartCard from "./cards/part-card";
import ProductCard from "./cards/product-card";
import ProductSkeleton from "./skeleton/product-skeleton";

// The home page previews the six newest of each type; the rest live on /inventory.
const HOME_LIMIT = 6;

/** Loading state shown while the cached product list streams in. */
export function InventorySkeleton() {
	return (
		<section className="bg-white py-20 sm:py-24">
			<div className="content-wrapper">
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<ProductSkeleton key={i} />
					))}
				</div>
			</div>
		</section>
	);
}

/** Interactive home inventory preview; data comes from the server (cached). */
const Inventory = ({ products }: { products: ProductWithOutUser[] }) => {
	const [filter, setFilter] = useState<string>("ALL");
	const [tab, setTab] = useState<InventoryTab>("trucks");
	const response = useMemo(() => ({ data: products }), [products]);

	// Memoize filtered products
	const { productParts, productTrucks, displayedInventoryTrucks } =
		useMemo(() => {
			if (!response?.data) {
				return {
					productParts: [],
					productTrucks: [],
					displayedInventoryTrucks: [],
				};
			}

			const products = response.data;
			const parts = products
				.filter((product) => product.productType === "PART")
				.slice(0, HOME_LIMIT);
			const trucks = products
				.filter((product) => product.productType === "TRUCK")
				.slice(0, HOME_LIMIT);
			const filteredTrucks =
				filter === "ALL"
					? trucks
					: trucks.filter((item) => item.category === filter);

			return {
				productParts: parts,
				productTrucks: trucks,
				displayedInventoryTrucks: filteredTrucks,
			};
		}, [response, filter]);

	const categoryCounts = useMemo(() => {
		const counts: Record<string, number> = { ALL: productTrucks.length };

		for (const item of productTrucks) {
			if (!item.category) continue;
			counts[item.category] = (counts[item.category] ?? 0) + 1;
		}

		return counts;
	}, [productTrucks]);

	const tabCounts = {
		trucks: productTrucks.length,
		parts: productParts.length,
	};

	if (!response?.data || response.data.length === 0) {
		return (
			<section className="bg-white py-20 sm:py-24">
				<div className="content-wrapper">
					<InventoryHeading description="Our machines are available in different sizes and shapes. When you need power and durability, our equipment is your best choice." />
					<div className="mt-10">
						<InventoryEmpty
							title="No products available"
							description="New stock is added regularly. Check back soon or contact us to discuss what you need."
						/>
					</div>
				</div>
			</section>
		);
	}

	const visibleCount =
		tab === "trucks" ? displayedInventoryTrucks.length : productParts.length;

	return (
		<section id="inventory" className="relative overflow-hidden bg-white py-20 sm:py-24">
			<div className="content-wrapper">
				<InventoryHeading
					description="Our machines are available in different sizes and shapes. When you need power and durability, our equipment is your best choice."
					action={<InventoryLink />}
				/>

				<Tabs
					value={tab}
					onValueChange={(value) => setTab(value as InventoryTab)}
					className="mt-10 w-full"
				>
					<div className="flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
						<InventoryTabList activeTab={tab} counts={tabCounts} />
						<p className="m-0 text-sm font-normal text-neutral-500">
							<span className="font-semibold text-[#0e132a]">
								{visibleCount}
							</span>{" "}
							{tab === "parts"
								? visibleCount === 1
									? "part"
									: "parts"
								: visibleCount === 1
									? "machine"
									: "machines"}{" "}
							shown
						</p>
					</div>

					{tab === "trucks" ? (
						<div className="mt-6">
							<CategoryFilter
								value={filter}
								onChange={setFilter}
								counts={categoryCounts}
							/>
						</div>
					) : null}

					<TabsContent value="trucks" className="mt-6">
						{displayedInventoryTrucks.length > 0 ? (
							<InventoryGrid>
								{displayedInventoryTrucks.map((inventory) => (
									<ProductCard key={inventory.id} inventory={inventory} />
								))}
							</InventoryGrid>
						) : (
							<InventoryEmpty
								description="Try a different category, or browse the full inventory to see everything we have in stock."
								action={
									<button
										type="button"
										onClick={() => setFilter("ALL")}
										className="rounded-full bg-[#0e132a] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
									>
										Show all machines
									</button>
								}
							/>
						)}
					</TabsContent>

					<TabsContent value="parts" className="mt-6">
						{productParts.length > 0 ? (
							<InventoryGrid>
								{productParts.map((inventory) => (
									<PartCard key={inventory.id} inventory={inventory} />
								))}
							</InventoryGrid>
						) : (
							<InventoryEmpty
								title="Parts catalogue coming soon"
								description="We are updating our parts listings. Tell us the part or model you need and our team will source it for you."
								action={
									<InventoryLink href="/contact">
										Request a part
									</InventoryLink>
								}
							/>
						)}
					</TabsContent>
				</Tabs>

				<div className="mt-12 flex flex-col items-center gap-4 border-t border-neutral-200 pt-10 text-center">
					<p className="m-0 text-sm font-normal text-neutral-500">
						Showing our latest {tab === "parts" ? "parts" : "machines"}. The
						full inventory has everything in stock.
					</p>
					<InventoryLink
						href={tab === "parts" ? "/inventory?tab=parts" : "/inventory"}
					>
						{tab === "parts" ? "Browse all parts" : "Browse all equipment"}
					</InventoryLink>
				</div>
			</div>
		</section>
	);
};

export default Inventory;
