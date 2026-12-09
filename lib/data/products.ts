import "server-only";

import { db } from "@/config/db.config";
import { ProductType } from "@/db/enums";
import { products } from "@/db/schema";
import type { ProductWithOutUser } from "@/types";
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";

/**
 * Public product reads, cached with Next.js 16 Cache Components.
 *
 * Every entry is tagged `products`; single products are also tagged
 * `product:<slug>`. Any write that changes what a visitor sees (create, edit,
 * activate, image upload/delete, stock change from an order) must call
 * `invalidateProducts()` so the catalogue refreshes immediately. The `hours`
 * life is only a safety net for writes made outside the app (scripts, SQL).
 */

export const PRODUCTS_TAG = "products";
export const productTag = (slug: string) => `product:${slug}`;

const HOME_ITEMS_PER_TYPE = 6;

/** Cached values must be plain data: dates become ISO strings. */
const toPlain = <T>(value: unknown): T => JSON.parse(JSON.stringify(value));

export async function getHomeProducts(): Promise<ProductWithOutUser[]> {
	"use cache";
	cacheLife("hours");
	cacheTag(PRODUCTS_TAG);

	const latestOfType = (type: "TRUCK" | "PART") =>
		db.query.products.findMany({
			where: and(eq(products.isActive, true), eq(products.productType, type)),
			orderBy: [desc(products.createdAt)],
			limit: HOME_ITEMS_PER_TYPE,
			with: { medias: true },
		});

	const [trucks, parts] = await Promise.all([
		latestOfType("TRUCK"),
		latestOfType("PART"),
	]);
	return toPlain([...trucks, ...parts]);
}

export async function getProductBySlug(
	slug: string
): Promise<ProductWithOutUser | null> {
	"use cache";
	cacheLife("hours");
	cacheTag(PRODUCTS_TAG, productTag(slug));

	if (!slug) return null;
	const product = await db.query.products.findFirst({
		where: eq(products.slug, slug),
		with: { medias: true },
	});
	return product ? toPlain(product) : null;
}

export type ProductQuery = {
	page: number;
	limit: number;
	q?: string | null;
	type?: string | null;
	category?: string | null;
};

/** Paginated catalogue listing used by /api/product (the /inventory page). */
export async function queryProducts({ page, limit, q, type, category }: ProductQuery) {
	"use cache";
	cacheLife("hours");
	cacheTag(PRODUCTS_TAG);

	const filters: SQL[] = [eq(products.isActive, true)];
	if (q) {
		const term = `%${q}%`;
		filters.push(
			or(
				ilike(products.title, term),
				ilike(products.description, term),
				ilike(products.category, term)
			)!
		);
	}
	if (type === ProductType.TRUCK || type === ProductType.PART) {
		filters.push(eq(products.productType, type));
	}
	if (category) filters.push(eq(products.category, category));
	const where = and(...filters);

	const [rows, totalRows] = await Promise.all([
		db.query.products.findMany({
			where,
			offset: (page - 1) * limit,
			limit,
			orderBy: [desc(products.createdAt)],
			with: { medias: true },
		}),
		db.select({ value: count() }).from(products).where(where),
	]);

	const totalItems = Number(totalRows[0]?.value ?? 0);
	const totalPages = Math.ceil(totalItems / limit);
	return toPlain<{
		products: ProductWithOutUser[];
		pagination: {
			currentPage: number;
			totalPages: number;
			totalItems: number;
			itemsPerPage: number;
			hasNextPage: boolean;
			hasPreviousPage: boolean;
		};
	}>({
		products: rows,
		pagination: {
			currentPage: page,
			totalPages,
			totalItems,
			itemsPerPage: limit,
			hasNextPage: page < totalPages,
			hasPreviousPage: page > 1,
		},
	});
}

/**
 * Expire every cached product read right away, so the next visitor gets fresh
 * data instead of a stale copy. Safe to call from Route Handlers and Server
 * Actions.
 */
export function invalidateProducts() {
	revalidateTag(PRODUCTS_TAG, { expire: 0 });
}

/** Newest active slugs, prerendered at build time; other slugs render on first visit and are then cached. */
export async function getPrerenderSlugs(limit = 24): Promise<{ slug: string }[]> {
	"use cache";
	cacheLife("hours");
	cacheTag(PRODUCTS_TAG);

	const rows = await db
		.select({ slug: products.slug })
		.from(products)
		.where(eq(products.isActive, true))
		.orderBy(desc(products.createdAt))
		.limit(limit);
	return rows;
}
