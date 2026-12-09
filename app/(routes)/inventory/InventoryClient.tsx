"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import Pagination from "@/components/Pagination";
import PartCard from "@/components/cards/part-card";
import ProductCard from "@/components/cards/product-card";
import {
	CategoryFilter,
	InventoryEmpty,
	InventoryGrid,
	InventoryHeading,
	InventoryTabList,
	InventoryTab,
} from "@/components/inventory/inventory-ui";
import ProductSkeleton from "@/components/skeleton/product-skeleton";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { ProductWithOutUser } from "@/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const ITEM_PER_PAGE = 16;

const fetchProducts = async (
	queryString: string,
	page: number,
	limit: number
) => {
	const url = queryString
		? `/api/product?q=${queryString}&page=${page}&limit=${limit}`
		: `/api/product?page=${page}&limit=${limit}`;

	const { data } = await axios.get<{
		products: ProductWithOutUser[];
		pagination: {
			totalCount: number;
			page: number;
			pageSize: number;
			totalPages: number;
		};
	}>(url);

	return data;
};

const InventoryClient = () => {
	const [filter, setFilter] = useState<string>("ALL");
	const searchParams = useSearchParams();
	const [tab, setTab] = useState<InventoryTab>(
		searchParams.get("tab") === "parts" ? "parts" : "trucks"
	);
	const [queryString, setQueryString] = useState("");
	const [page, setPage] = useState<number>(1);
	const limit = ITEM_PER_PAGE;

	useEffect(() => {
		const query = searchParams.toString();
		setQueryString(query);
		setPage(1);
	}, [searchParams]);

	const {
		data: response,
		isPending,
		error,
		isFetching,
		isPlaceholderData,
	} = useQuery({
		queryKey: ["home-inventories", queryString, page],
		queryFn: () => fetchProducts(queryString, page, limit),
		placeholderData: keepPreviousData,
		enabled: true,
	});

	// Extract products and pagination metadata from response
	const products = response?.products || [];
	const pagination = response?.pagination;

	const productParts = products.filter(
		(product: ProductWithOutUser) => product.productType === "PART"
	);
	const productTrucks = products.filter(
		(product: ProductWithOutUser) => product.productType === "TRUCK"
	);

	const displayedInventoryTrucks = useMemo(() => {
		if (filter === "ALL") return productTrucks;
		return productTrucks.filter((item) => item.category === filter);
	}, [filter, productTrucks]);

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

	// Loading state
	if (isPending) {
		return (
			<section className="bg-white py-12 sm:py-16">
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

	// Error state
	if (error) {
		return (
			<section className="bg-white py-12 sm:py-16">
				<div className="content-wrapper">
					<InventoryEmpty
						title="Could not load products"
						description="Something went wrong while retrieving the inventory. Please refresh the page or try again shortly."
					/>
				</div>
			</section>
		);
	}

	// No products state
	if (!products || products.length === 0) {
		return (
			<section className="bg-white py-12 sm:py-16">
				<div className="content-wrapper">
					<InventoryHeading />
					<div className="mt-10">
						<InventoryEmpty
							title="No products found"
							description="Try a different search term, or browse the full inventory."
						/>
					</div>
				</div>
			</section>
		);
	}

	const visibleCount =
		tab === "trucks" ? displayedInventoryTrucks.length : productParts.length;

	return (
		<section className="bg-white py-12 sm:py-16">
			<div className="content-wrapper">
				<InventoryHeading description="Browse our full range of trucks, earthmoving equipment and parts. Filter by category to find the right machine for the job." />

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
							{visibleCount === 1 ? "item" : "items"} on this page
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
								title="No parts on this page"
								description="Parts may appear on another page, or tell us the part you need and our team will source it for you."
								action={
									<a
										href="/contact"
										className="rounded-full bg-[#0e132a] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
									>
										Request a part
									</a>
								}
							/>
						)}
					</TabsContent>
				</Tabs>

				{/* @ts-ignore */}
				{pagination && pagination.hasNextPage && (
					<div className="flex items-center justify-center gap-3 mt-12">
						<Pagination
							currentPage={page}
							totalItems={pagination.totalCount}
							onPageChange={(page) => setPage(page)}
							isPreviousData={isPlaceholderData}
							itemPerPage={ITEM_PER_PAGE}
						/>

						{isFetching && <LoadingSpinner />}
					</div>
				)}
			</div>
		</section>
	);
};

export default InventoryClient;
