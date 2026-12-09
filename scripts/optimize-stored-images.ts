/**
 * Shrinks product photos that were uploaded before upload-time compression.
 *
 * For every media row whose image is not WebP yet, it downloads the original,
 * resizes it to 1600px max and re-encodes it as WebP (lib/backend/image.ts),
 * uploads the result as a NEW file, and points the media row at it.
 * Originals are never deleted, so this can be undone by restoring old URLs
 * (each change is printed as "old -> new").
 *
 *   pnpm images:optimize            # dry run: lists what would change
 *   pnpm images:optimize --apply    # does the work
 *   pnpm images:optimize --apply --limit 10
 */
import "dotenv/config";
import { newS3 } from "@/actions/getS3Client";
import { db, disconnect } from "@/config/db.config";
import { medias } from "@/db/schema";
import { IMMUTABLE_CACHE_CONTROL, optimizeImage } from "@/lib/backend/image";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { eq } from "drizzle-orm";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const limitArg = args.indexOf("--limit");
const LIMIT = limitArg >= 0 ? Number(args[limitArg + 1]) : Infinity;
const CONCURRENCY = 3;
const DOWNLOAD_TIMEOUT_MS = 180_000;

const Bucket = process.env.S3_BUCKET_NAME;
const PUBLIC_URL = process.env.NEXT_PUBLIC_S3_URL;

function kb(bytes: number) {
	return `${Math.round(bytes / 1024)} KB`;
}

async function download(url: string) {
	const response = await fetch(url, {
		signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return {
		buffer: Buffer.from(await response.arrayBuffer()),
		contentType: response.headers.get("content-type") ?? undefined,
	};
}

async function processRow(row: { id: string; url: string }) {
	const { buffer, contentType } = await download(row.url);
	const name = row.url.split("/").pop() ?? "image";
	const result = await optimizeImage(buffer, contentType, name);

	if (!result.optimized) {
		console.log(`  skip  ${name}: already as small as it gets (${kb(buffer.length)})`);
		return { saved: 0 };
	}

	const baseName = name.replace(/\.[^.]+$/, "");
	const key = `uploads/${baseName}.webp`;
	const newUrl = `${PUBLIC_URL}/${key}`;
	const saved = buffer.length - result.body.length;

	console.log(
		`  ${APPLY ? "done" : "would"}  ${name}: ${kb(buffer.length)} -> ${kb(result.body.length)}`
	);

	if (APPLY) {
		await newS3.send(
			new PutObjectCommand({
				Bucket,
				Key: key,
				Body: result.body,
				ContentType: result.contentType,
				CacheControl: IMMUTABLE_CACHE_CONTROL,
			})
		);
		await db.update(medias).set({ url: newUrl }).where(eq(medias.id, row.id));
		console.log(`        ${row.url} -> ${newUrl}`);
	}

	return { saved };
}

async function main() {
	if (!Bucket || !PUBLIC_URL) {
		throw new Error("S3_BUCKET_NAME and NEXT_PUBLIC_S3_URL must be set in .env");
	}

	const rows = (await db.select({ id: medias.id, url: medias.url }).from(medias))
		.filter((row): row is { id: string; url: string } => !!row.url)
		.filter((row) => !/\.webp(\?|$)/i.test(row.url))
		.slice(0, LIMIT);

	console.log(
		`${rows.length} image(s) to process${APPLY ? "" : " (dry run, pass --apply to write)"}\n`
	);

	let savedTotal = 0;
	let failed = 0;
	const queue = [...rows];

	await Promise.all(
		Array.from({ length: CONCURRENCY }, async () => {
			while (queue.length) {
				const row = queue.shift()!;
				try {
					const { saved } = await processRow(row);
					savedTotal += saved;
				} catch (error) {
					failed += 1;
					console.error(`  fail  ${row.url}: ${(error as Error).message}`);
				}
			}
		})
	);

	console.log(
		`\n${APPLY ? "Saved" : "Would save"} ${kb(savedTotal)} in total. ${failed} failed.`
	);
}

main()
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(() => disconnect());
