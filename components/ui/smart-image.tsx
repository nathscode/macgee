"use client";

import { cn } from "@/lib/utils";
import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";

const FALLBACK_IMAGE = "/placeholder-image.png";

// Hosts configured in next.config.js `images.remotePatterns`. Images from these
// go through the Next image optimizer (resized, WebP/AVIF). Anything else is
// served as-is so an unknown host never breaks the page.
const OPTIMIZABLE_HOSTS = ["s3.tebi.io", "de-zlg1.safes3.com", "i.ibb.co"];

function canOptimize(src: ImageProps["src"]) {
	if (typeof src !== "string") return true;
	if (src.startsWith("/")) return true;
	try {
		return OPTIMIZABLE_HOSTS.includes(new URL(src).hostname);
	} catch {
		return false;
	}
}

type SmartImageProps = Omit<ImageProps, "onLoad" | "onError"> & {
	/** Classes for the wrapper that holds the shimmer. Must give it a size when `fill` is used. */
	wrapperClassName?: string;
	/** "dark" uses a navy shimmer for images placed on dark sections. */
	tone?: "light" | "dark";
	fallbackSrc?: string;
};

/**
 * next/image with a shimmer placeholder that fades the picture in once it has
 * decoded, and swaps to a fallback if the source fails.
 */
export default function SmartImage({
	src,
	alt,
	className,
	wrapperClassName,
	tone = "light",
	fallbackSrc = FALLBACK_IMAGE,
	unoptimized,
	...props
}: SmartImageProps) {
	const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);
	const [loaded, setLoaded] = useState(false);
	// If the optimizer fails (e.g. the storage host is too slow and the
	// optimizer times out), retry the original file directly before giving up.
	const [bypassOptimizer, setBypassOptimizer] = useState(false);

	useEffect(() => {
		setCurrentSrc(src || fallbackSrc);
		setLoaded(false);
		setBypassOptimizer(false);
	}, [src, fallbackSrc]);

	const optimized = !bypassOptimizer && (unoptimized === undefined ? canOptimize(currentSrc) : !unoptimized);

	return (
		<span
			className={cn(
				"relative block overflow-hidden",
				tone === "dark" ? "bg-white/[0.06]" : "bg-neutral-100",
				wrapperClassName
			)}
		>
			<span
				aria-hidden
				className={cn(
					"smart-image-shimmer pointer-events-none absolute inset-0 transition-opacity duration-500",
					tone === "dark" && "smart-image-shimmer--dark",
					loaded ? "opacity-0" : "opacity-100"
				)}
			/>
			<Image
				{...props}
				src={currentSrc}
				alt={alt}
				unoptimized={!optimized}
				onLoad={() => setLoaded(true)}
				onError={() => {
					if (optimized && currentSrc !== fallbackSrc) {
						setBypassOptimizer(true);
					} else if (currentSrc !== fallbackSrc) {
						setCurrentSrc(fallbackSrc);
					} else {
						setLoaded(true);
					}
				}}
				className={cn(
					"transition-[opacity,filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
					loaded ? "opacity-100 blur-0" : "opacity-0 blur-md",
					className
				)}
			/>
		</span>
	);
}
