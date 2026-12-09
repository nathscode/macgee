"use client";

import { cn } from "@/lib/utils";
import {
	type CSSProperties,
	type ElementType,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";

type RevealProps = {
	children: ReactNode;
	className?: string;
	/** Delay in ms, for staggering siblings. */
	delay?: number;
	as?: ElementType;
};

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. Uses one IntersectionObserver and a CSS transition (no animation
 * library on the critical path). Respects prefers-reduced-motion, and content
 * that is already on screen when the page loads is shown immediately.
 */
export default function Reveal({
	children,
	className,
	delay = 0,
	as: Tag = "div",
}: RevealProps) {
	const ref = useRef<HTMLElement>(null);
	const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const rect = node.getBoundingClientRect();
		const alreadyVisible = rect.top < window.innerHeight * 0.9;

		if (reduce || alreadyVisible || !("IntersectionObserver" in window)) {
			setState("shown");
			return;
		}

		setState("hidden");
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					setState("shown");
					observer.disconnect();
				}
			},
			{ rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return (
		<Tag
			ref={ref}
			data-reveal={state}
			style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
			className={cn("reveal", className)}
		>
			{children}
		</Tag>
	);
}
