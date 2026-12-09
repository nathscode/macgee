"use client";

import { useEffect } from "react";

/**
 * Inertia-style smooth scrolling (Lenis) for the page it is rendered on.
 * Loaded lazily after hydration so it never blocks first paint, skipped for
 * touch devices (native momentum is already smooth) and for visitors who
 * prefer reduced motion. Native scroll stays in charge, so the sticky header,
 * IntersectionObserver reveals and anchor links keep working.
 */
export default function SmoothScroll() {
	useEffect(() => {
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const coarse = window.matchMedia("(pointer: coarse)").matches;
		if (reduce || coarse) return;

		let frame = 0;
		let destroyed = false;
		let lenis: { raf: (time: number) => void; destroy: () => void } | null = null;

		import("lenis").then(({ default: Lenis }) => {
			if (destroyed) return;
			lenis = new Lenis({
				duration: 1.1,
				easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
				anchors: { offset: -80 },
			});
			const loop = (time: number) => {
				lenis?.raf(time);
				frame = requestAnimationFrame(loop);
			};
			frame = requestAnimationFrame(loop);
		});

		return () => {
			destroyed = true;
			cancelAnimationFrame(frame);
			lenis?.destroy();
		};
	}, []);

	return null;
}
