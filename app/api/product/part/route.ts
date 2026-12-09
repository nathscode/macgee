import { invalidateProducts } from "@/lib/data/products";
import getCurrentUser from "@/actions/getCurrentUser";
import { newS3 } from "@/actions/getS3Client";
import { db } from "@/config/db.config";
import { medias, products, users } from "@/db/schema";
import { SKUGenerator } from "@/config/sku";
import { CustomError } from "@/lib/backend/errors";
import { getLogger } from "@/lib/backend/logger";
import { getRandomNumber, handlerNativeResponse } from "@/lib/backend/utils";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import {
	IMMUTABLE_CACHE_CONTROL,
	optimizeImage,
} from "@/lib/backend/image";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import slugify from "slugify";
import {
	determineProductType,
	generateUniqueSlug,
	handleError,
} from "../route";

const logger = getLogger();
const Bucket = process.env.S3_BUCKET_NAME;
export async function POST(req: NextRequest) {
	try {
		// 1. Authentication check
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

		// 3. Request validation
		const formData = await req.formData();
		const images: File[] = formData.getAll("images") as File[];
		const title: string = formData.get("title") as string;
		const price: string = formData.get("price") as string;
		const condition: string = formData.get("condition") as string;
		const productType: string = formData.get("productType") as string;
		const currentStock: string = formData.get("currentStock") as string;
		const minimumStock: string = formData.get("minimumStock") as string;
		const manufacturer: string = formData.get("manufacturer") as string;
		const description: string = formData.get("description") as string;

		if (!title || !price || !productType || !condition) {
			return handlerNativeResponse(
				{
					status: 400,
					errors: {
						message: "Missing required fields",
					},
				},
				400,
			);
		}
		// 4. Process product type
		const productTyped = determineProductType(productType);

		// 5. Generate unique slug
		const baseSlug = slugify(title, { lower: true });
		const slug = await generateUniqueSlug(baseSlug);

		// 6. Generate SKU
		const skuGenerator = await SKUGenerator.getInstance();
		const sku = await skuGenerator.generateSKU(productTyped);

		// 7. Create product
		const result = await db.transaction(async (tx) => {
			const [newProduct] = await tx
				.insert(products)
				.values({
					userId: session.id!,
					title: title,
					slug,
					sku,
					description: description,
					productType: productTyped,
					currentStock: Number(currentStock),
					minimumStock: Number(minimumStock),
					manufacturer: manufacturer,
					condition: condition,
					price: price,
				})
				.returning();

			if (!newProduct) {
				throw new CustomError("Error creating product", 500);
			}

			const uploadedImages = await Promise.all(
				images.map(async (image) => {
					const buffer = Buffer.from(await image.arrayBuffer());
					// Resize to 1600px max and re-encode as WebP before storing.
					const optimized = await optimizeImage(
						buffer,
						image.type,
						image.name,
					);
					const uniqueName = `${Date.now()}_${getRandomNumber(1, 999999)}`;
					const filename = `${uniqueName}.${optimized.ext}`;

					const fileParams = {
						Bucket,
						Key: `uploads/${filename}`,
						Body: optimized.body,
						ContentType: optimized.contentType,
						CacheControl: IMMUTABLE_CACHE_CONTROL,
					};
					await newS3.send(new PutObjectCommand(fileParams));

					return {
						url: `${process.env.NEXT_PUBLIC_S3_URL}/uploads/${filename}`,
						productId: newProduct.id,
					};
				}),
			);

			if (uploadedImages.length > 0) {
				await tx
					.insert(medias)
					.values(uploadedImages)
					.onConflictDoNothing();
			}
			return newProduct;
		});

		invalidateProducts();
		return NextResponse.json({ status: "success", slug: result.slug });
	} catch (error) {
		return handleError(error);
	}
}
