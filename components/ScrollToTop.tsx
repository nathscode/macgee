"use client";

import { cn } from "@/lib/utils";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export const ScrollToTop = () => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setIsVisible(window.scrollY > 600);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<button
			type="button"
			aria-label="Back to top"
			tabIndex={isVisible ? 0 : -1}
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			className={cn(
				"fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-[0_12px_28px_-12px_rgba(255,0,38,0.7)] transition-[opacity,transform] duration-300 hover:-translate-y-0.5",
				isVisible
					? "translate-y-0 opacity-100"
					: "pointer-events-none translate-y-3 opacity-0"
			)}
		>
			<ArrowUp className="h-5 w-5" />
		</button>
	);
};
