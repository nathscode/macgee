import { db } from "@/config/db.config";
import { products } from "@/db/schema";
import { handlerNativeResponse } from "@/lib/backend/utils";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
	req: NextRequest,
	{ params }: { params: Promise<{ slug: string }> }
) {
	const { slug } = await params;
	if (req.method !== "GET") {
		return handlerNativeResponse(
			{ status: 405, errors: { message: "Method not allowed" } },
			405
		);
	}
	try {
		const product = await db.query.products.findFirst({
			where: eq(products.slug, slug),
			// Never join users here: this endpoint is public.
			with: { medias: true },
		});

		if (!product) {
			return handlerNativeResponse(
				{ status: 404, errors: { message: "Property not found" } },
				404
			);
		}
		return NextResponse.json(product);
	} catch (error) {
		console.log("Error in fetching product slug", error);
		return handlerNativeResponse(
			{ status: 500, errors: { message: "Internal server error" } },
			500
		);
	}
}
