import { invalidateProducts } from "@/lib/data/products";
import getCurrentUser from "@/actions/getCurrentUser";
import { newS3 } from "@/actions/getS3Client";
import { db } from "@/config/db.config";
import { medias, products, users } from "@/db/schema";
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

const logger = getLogger();
const Bucket = process.env.S3_BUCKET_NAME;

export async function PATCH(req: NextRequest) {
	if (req.method !== "PATCH") {
		return handlerNativeResponse(
			{ status: 405, errors: { message: "Method not allowed" } },
			405,
		);
	}

	try {
		// 1. **Authorization Check**
		const session = await getCurrentUser();
		if (!session) throw new CustomError("Unauthorized user", 401);

		const user = await db.query.users.findFirst({
			where: eq(users.email, session.email as string),
		});
		if (!user || (user.role !== "ADMIN" && user.role !== "MANAGER")) {
			throw new CustomError("Not authorized to make this request", 403);
		}

		// 2. **Extract FormData**
		const formData = await req.formData();
		const slug = formData.get("slug") as string;
		const images = formData.getAll("images") as File[];

		if (!slug || images.length === 0) {
			logger.warn("Invalid input data: Missing slug or images");
			return handlerNativeResponse(
				{ status: 400, errors: { message: "Invalid input data" } },
				400,
			);
		}

		// 3. **Check if Product Exists**
		const product = await db.query.products.findFirst({
			where: eq(products.slug, slug),
		});
		if (!product) {
			logger.warn(`Product with slug '${slug}' not found`);
			return handlerNativeResponse(
				{ status: 404, errors: { message: "Product not found" } },
				404,
			);
		}

		// 4. **Upload Images in Parallel**
		const uploadedImages = await Promise.all(
			images.map(async (image) => {
				try {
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
						productId: product.id,
					};
				} catch (err) {
					logger.error(`Image upload failed for ${image.name}: ${err}`);
					return null;
				}
			}),
		);

		// 5. **Filter Out Failed Uploads**
		const validImages = uploadedImages.filter((img) => img !== null);
		if (validImages.length === 0) {
			logger.error("No images were uploaded successfully.");
			return handlerNativeResponse(
				{ status: 500, message: "Image upload failed. Try again." },
				500,
			);
		}

		// 6. **Save Uploaded Images to Database**
		await db.insert(medias).values(
			validImages.map((img) => ({
				url: img!.url,
				productId: img!.productId,
			})),
		);

		logger.info(
			`Successfully uploaded ${validImages.length} images for product ${slug}`,
		);

		invalidateProducts();
		return NextResponse.json({ status: "success", slug });
	} catch (error: any) {
		logger.error(`Unexpected error: ${error.message}`);
		return handlerNativeResponse({ status: 500, message: error.message }, 500);
	}
}
