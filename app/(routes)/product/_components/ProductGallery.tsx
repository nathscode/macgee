"use client";

import SmartImage from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
	images: string[];
	title: string;
};

/**
 * Swipeable product gallery built on native scroll-snap: swipe on phones,
 * arrows/keyboard/thumbnails elsewhere. Only the first photo is loaded
 * eagerly; the rest load as they come near the viewport, and every photo is
 * served resized through the image optimizer (via SmartImage).
 */
export default function ProductGallery({ images, title }: Props) {
	const trackRef = useRef<HTMLDivElement>(null);
	const thumbsRef = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);
	const count = images.length;

	const goTo = useCallback((next: number) => {
		const track = trackRef.current;
		if (!track) return;
		const clamped = Math.max(0, Math.min(next, track.children.length - 1));
		track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
	}, []);

	// Keep the active index in sync with swipes and scrolls.
	useEffect(() => {
		const track = trackRef.current;
		if (!track) return;
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				setIndex(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)));
			});
		};
		track.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			track.removeEventListener("scroll", onScroll);
		};
	}, []);

	// Keep the active thumbnail visible.
	useEffect(() => {
		const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined;
		thumb?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
	}, [index]);

	if (count === 0) {
		return (
			<div className="grid aspect-[4/3] w-full place-items-center rounded-3xl bg-neutral-100 text-neutral-400">
				<div className="flex flex-col items-center gap-2 text-sm">
					<ImageOff className="h-8 w-8" />
					Photos coming soon
				</div>
			</div>
		);
	}

	return (
		<div>
			<div
				className="group relative overflow-hidden rounded-3xl bg-neutral-100"
				role="region"
				aria-roledescription="carousel"
				aria-label={`Photos of ${title}`}
				tabIndex={0}
				onKeyDown={(event) => {
					if (event.key === "ArrowRight") goTo(index + 1);
					if (event.key === "ArrowLeft") goTo(index - 1);
				}}
			>
				<div
					ref={trackRef}
					className="flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
				>
					{images.map((src, i) => (
						<div
							key={src + i}
							className="relative h-full w-full shrink-0 snap-center"
							aria-roledescription="slide"
							aria-label={`${i + 1} of ${count}`}
						>
							<SmartImage
								src={src}
								alt={`${title}, photo ${i + 1}`}
								fill
								priority={i === 0}
								loading={i === 0 ? undefined : "lazy"}
								sizes="(min-width: 1024px) 680px, 100vw"
								wrapperClassName="absolute inset-0"
								className="object-cover"
							/>
						</div>
					))}
				</div>

				{count > 1 ? (
					<>
						<span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#0e132a]/75 px-3 py-1 text-xs font-semibold tabular-nums text-white">
							{index + 1} / {count}
						</span>
						<button
							type="button"
							onClick={() => goTo(index - 1)}
							disabled={index === 0}
							aria-label="Previous photo"
							className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0e132a] shadow-[0_8px_24px_-12px_rgba(14,19,42,0.6)] transition-[opacity,transform] hover:scale-105 disabled:pointer-events-none disabled:opacity-0 sm:grid"
						>
							<ChevronLeft className="h-5 w-5" />
						</button>
						<button
							type="button"
							onClick={() => goTo(index + 1)}
							disabled={index === count - 1}
							aria-label="Next photo"
							className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0e132a] shadow-[0_8px_24px_-12px_rgba(14,19,42,0.6)] transition-[opacity,transform] hover:scale-105 disabled:pointer-events-none disabled:opacity-0 sm:grid"
						>
							<ChevronRight className="h-5 w-5" />
						</button>
						{/* Phone position dots */}
						<div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5 sm:hidden">
							{images.map((_, i) => (
								<span
									key={i}
									className={cn(
										"h-1.5 rounded-full bg-white transition-all",
										i === index ? "w-5" : "w-1.5 opacity-60"
									)}
								/>
							))}
						</div>
					</>
				) : null}
			</div>

			{count > 1 ? (
				<div
					ref={thumbsRef}
					className="mt-3 hidden gap-3 overflow-x-auto pb-1 [scrollbar-width:thin] sm:flex"
				>
					{images.map((src, i) => (
						<button
							key={src + i}
							type="button"
							onClick={() => goTo(i)}
							aria-label={`Show photo ${i + 1}`}
							aria-current={i === index}
							className={cn(
								"relative h-20 w-28 shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 transition-[box-shadow,opacity]",
								i === index
									? "ring-brand"
									: "opacity-70 ring-transparent hover:opacity-100"
							)}
						>
							<SmartImage
								src={src}
								alt=""
								fill
								loading="lazy"
								sizes="112px"
								wrapperClassName="absolute inset-0"
								className="object-cover"
							/>
						</button>
					))}
				</div>
			) : null}
		</div>
	);
}
