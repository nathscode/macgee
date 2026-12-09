import { db } from "@/config/db.config";
import { products } from "@/db/schema";
import { ProductWithExtras, User, exclude } from "@/types";
import { desc, eq } from "drizzle-orm";

export const getAllProducts = async (): Promise<ProductWithExtras[] | null> => {

	try {
		const productList = await db.query.products.findMany({
			where: eq(products.isActive, true),
			orderBy: [desc(products.createdAt)],
			with: {
				user: true,
				medias: true,
			},
		});

		if (!productList) return [];
		const plainProducts = productList.map((product) => {
			if (product.user !== null) {
				const userWithoutSensitiveFields = exclude<
					User,
					| "password"
					| "passwordResetAt"
					| "verificationCode"
					| "passwordResetToken"
					| "emailVerified"
				>(product.user, [
					"password",
					"passwordResetAt",
					"verificationCode",
					"passwordResetToken",
					"emailVerified",
				]);
				return { ...product, user: userWithoutSensitiveFields };
			}
			return product;
		});

		return JSON.parse(JSON.stringify(plainProducts));
	} catch (error) {
		console.log("[GET_PRODUCTS]", error);
		return [];
	}
};
