"use server";
import { db } from "@/config/db.config";
import { products } from "@/db/schema";
import { ProductWithExtras } from "@/types";
import { eq } from "drizzle-orm";

export default async function fetchProductBySlug(
	slug: string
): Promise<ProductWithExtras | null> {
	if (!slug) {
		return null;
	}
	try {
		const product = await db.query.products.findFirst({
			where: eq(products.slug, slug),
			with: {
				user: true,
				medias: true,
			},
		});

		if (!product) {
			return null;
		}

		const plainProduct = JSON.parse(JSON.stringify(product));
		return plainProduct;
	} catch (error) {
		console.log("Error in fetching product slug", error);
		return null;
	}
}
