"use client";

import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Filter } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export type InventoryTab = "trucks" | "parts";

export const INVENTORY_CATEGORIES = [
	{ value: "ALL", label: "All" },
	{ value: "EXCAVATOR", label: "Excavators" },
	{ value: "DUMPER", label: "Dumper" },
	{ value: "ROLLER", label: "Roller" },
	{ value: "TRUCK", label: "Truck" },
	{ value: "SLEEPER", label: "Sleeper" },
	{ value: "LOADER", label: "Wheel Loaders" },
] as const;

const TABS: { value: InventoryTab; label: string }[] = [
	{ value: "trucks", label: "Trucks" },
	{ value: "parts", label: "Parts" },
];

export function InventoryHeading({
	description,
	action,
}: {
	description?: string;
	action?: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
					<span className="h-1.5 w-1.5 rounded-full bg-brand" />
					Our inventory
				</span>
				<h2 className="mt-5 text-3xl font-bold uppercase leading-[1.05] tracking-tight text-[#0e132a] sm:text-5xl">
					Our Equipments Listing
				</h2>
				{description ? (
					<p className="m-0 mt-3 max-w-xl text-sm font-normal leading-7 text-neutral-500 sm:text-base">
						{description}
					</p>
				) : null}
			</div>
			{action}
		</div>
	);
}

export function InventoryLink({
	href = "/inventory",
	children = "View all equipment",
}: {
	href?: string;
	children?: ReactNode;
}) {
	return (
		<Link
			href={href}
			className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#0e132a] transition-colors hover:border-brand hover:bg-brand hover:text-white"
		>
			{children}
			<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
		</Link>
	);
}

export function InventoryTabList({
	activeTab,
	counts,
}: {
	activeTab: InventoryTab;
	counts: Record<InventoryTab, number>;
}) {
	return (
		<TabsList className="inline-flex h-auto w-auto items-center justify-start space-x-0 gap-1 overflow-visible rounded-full border border-neutral-200 bg-neutral-100 p-1.5 mx-0">
			{TABS.map((tab) => {
				const isActive = activeTab === tab.value;

				return (
					<TabsTrigger
						key={tab.value}
						value={tab.value}
						className="relative isolate inline-flex items-center gap-2 rounded-full border-0 px-5 py-2.5 text-sm font-semibold text-neutral-500 transition-colors bottom-0 data-[state=active]:border-0 data-[state=active]:font-semibold data-[state=active]:text-white"
					>
						{isActive ? (
							<motion.span
								layoutId="inventory-tab-pill"
								className="absolute inset-0 -z-10 rounded-full bg-[#0e132a]"
								transition={{ type: "spring", stiffness: 500, damping: 40 }}
							/>
						) : null}
						<span className="relative z-10">{tab.label}</span>
						<span
							className={cn(
								"relative z-10 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums transition-colors",
								isActive
									? "bg-white/15 text-white"
									: "bg-white text-neutral-500"
							)}
						>
							{counts[tab.value]}
						</span>
					</TabsTrigger>
				);
			})}
		</TabsList>
	);
}

export function CategoryFilter({
	value,
	onChange,
	counts,
}: {
	value: string;
	onChange: (value: string) => void;
	counts?: Record<string, number>;
}) {
	return (
		<div className="flex min-w-0 items-center gap-2">
			<span className="hidden shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400 sm:inline-flex">
				<Filter className="h-3.5 w-3.5" />
				Filter
			</span>
			<div className="-mx-1 flex max-w-full items-center gap-2 overflow-x-auto px-1 py-1">
				{INVENTORY_CATEGORIES.map((category) => {
					const isActive = value === category.value;
					const count = counts?.[category.value] ?? 0;

					return (
						<button
							key={category.value}
							type="button"
							onClick={() => onChange(category.value)}
							aria-pressed={isActive}
							className={cn(
								"relative isolate shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
								isActive
									? "border-brand text-white"
									: "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-[#0e132a]"
							)}
						>
							{isActive ? (
								<motion.span
									layoutId="inventory-category-pill"
									className="absolute inset-0 -z-10 rounded-full bg-brand"
									transition={{ type: "spring", stiffness: 500, damping: 40 }}
								/>
							) : null}
							<span className="relative z-10">{category.label}</span>
							{counts && count > 0 ? (
								<span
									className={cn(
										"relative z-10 ml-1.5 text-[10px] font-bold tabular-nums",
										isActive ? "text-white/70" : "text-neutral-400"
									)}
								>
									{count}
								</span>
							) : null}
						</button>
					);
				})}
			</div>
		</div>
	);
}

export function InventoryGrid({ children }: { children: ReactNode }) {
	return (
		<ul className="grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
			{children}
		</ul>
	);
}

export function InventoryEmpty({
	title = "No items in this category",
	description,
	action,
}: {
	title?: string;
	description?: string;
	action?: ReactNode;
}) {
	return (
		<div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 px-6 py-12 text-center">
			<span className="grid h-14 w-14 place-items-center rounded-full bg-white text-neutral-400 shadow-sm">
				<AlertCircle className="h-6 w-6" />
			</span>
			<p className="m-0 mt-4 text-base font-semibold text-[#0e132a]">{title}</p>
			{description ? (
				<p className="m-0 mt-1 max-w-sm text-sm font-normal text-neutral-500">{description}</p>
			) : null}
			{action ? <div className="mt-5">{action}</div> : null}
		</div>
	);
}
