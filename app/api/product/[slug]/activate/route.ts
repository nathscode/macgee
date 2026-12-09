import { invalidateProducts } from "@/lib/data/products";
import getCurrentUser from "@/actions/getCurrentUser";
import { db } from "@/config/db.config";
import { products, users } from "@/db/schema";
import { CustomError } from "@/lib/backend/errors";
import { handlerNativeResponse } from "@/lib/backend/utils";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
	req: NextRequest,
	{ params }: { params: Promise<{ slug: string }> }
) {
	const { slug } = await params;
	if (req.method !== "PATCH") {
		return handlerNativeResponse(
			{ status: 405, errors: { message: "Method not allowed" } },
			405
		);
	}
	const session = await getCurrentUser();
	if (!session) {
		throw new CustomError("Unauthorized user", 401);
	}

	// 2. Authorization check
	const user = await db.query.users.findFirst({
		where: eq(users.email, session.email as string),
	});

	if (!user || (user.role !== "ADMIN" && user.role !== "MANAGER")) {
		throw new CustomError("Not authorized to make this request", 403);
	}
	try {
		const product = await db.query.products.findFirst({
			where: eq(products.slug, slug),
		});

		if (!product) {
			return handlerNativeResponse(
				{ status: 404, errors: { message: "product not found" } },
				404
			);
		}
		const [productUpdateActive] = await db
			.update(products)
			.set({
				isActive: !product.isActive,
			})
			.where(eq(products.slug, slug))
			.returning();
		if (productUpdateActive) {
			invalidateProducts();
			return NextResponse.json({ success: true });
		}
	} catch (error: any) {
		return handlerNativeResponse(
			{
				status: error.status,
				errors: {
					message: error.message,
				},
			},
			error.status
		);
	}
}
