/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	// Self-contained server bundle for Docker hosts (see Dockerfile). Vercel
	// ignores this and uses its own output.
	output: "standalone",
	// Next.js 16 caching: data is dynamic unless a function opts in with
	// "use cache" (see lib/data/products.ts). Public pages prerender a static
	// shell; product writes expire the cache via revalidateTag.
	cacheComponents: true,
	partialPrefetching: true,
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "s3.tebi.io" },
			{ protocol: "https", hostname: "de-zlg1.safes3.com" },
			{ protocol: "https", hostname: "i.ibb.co" },
		],
		formats: ["image/avif", "image/webp"],
		// Uploads use unique file names, so optimized copies can be cached long.
		minimumCacheTTL: 60 * 60 * 24 * 30,
	},
	experimental: {
		// The S3 host can take well over the default 7s to send large originals.
		// Give the optimizer time to fetch once; every later visitor gets the
		// small cached AVIF/WebP instead of the multi-MB original.
		imgOptTimeoutInSeconds: 90,
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	// Next.js 16 uses Turbopack by default. The legacy webpack fallback
	// polyfills for server-only modules are no longer needed.
	turbopack: {},
};

module.exports = nextConfig;
