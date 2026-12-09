import sharp from "sharp";

/** Longest edge kept for product photos. Big enough for the detail page and zoom. */
export const MAX_IMAGE_EDGE = 1600;
const WEBP_QUALITY = 80;

export type OptimizedImage = {
	body: Buffer;
	contentType: string;
	ext: string;
	/** True when the image was re-encoded; false when the original was kept. */
	optimized: boolean;
};

const CONVERTIBLE = new Set([
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp",
	"image/avif",
	"image/heic",
	"image/heif",
	"image/tiff",
]);

function extFromName(name?: string) {
	const ext = name?.split(".").pop()?.toLowerCase();
	return ext && ext.length <= 5 ? ext : "bin";
}

/**
 * Resizes a photo to at most MAX_IMAGE_EDGE on its longest side (never
 * enlarging), applies the EXIF rotation, strips metadata and re-encodes it as
 * WebP. A typical 1.5 MB phone photo comes out around 150–250 KB.
 *
 * Anything that is not a supported raster image, or that fails to decode, is
 * returned unchanged so an upload never fails because of compression.
 */
export async function optimizeImage(
	input: Buffer,
	contentType?: string,
	fileName?: string
): Promise<OptimizedImage> {
	const original: OptimizedImage = {
		body: input,
		contentType: contentType || "application/octet-stream",
		ext: extFromName(fileName),
		optimized: false,
	};

	if (contentType && !CONVERTIBLE.has(contentType.toLowerCase())) {
		return original;
	}

	try {
		const body = await sharp(input, { failOn: "none" })
			.rotate()
			.resize({
				width: MAX_IMAGE_EDGE,
				height: MAX_IMAGE_EDGE,
				fit: "inside",
				withoutEnlargement: true,
			})
			.webp({ quality: WEBP_QUALITY, effort: 4 })
			.toBuffer();

		// Already-small files can grow when re-encoded; keep whichever is smaller.
		if (body.length >= input.length && original.ext !== "bin") {
			return original;
		}

		return { body, contentType: "image/webp", ext: "webp", optimized: true };
	} catch {
		return original;
	}
}

/** Uploads get unique names, so browsers and CDNs may cache them forever. */
export const IMMUTABLE_CACHE_CONTROL = "public, max-age=31536000, immutable";
