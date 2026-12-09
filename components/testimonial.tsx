"use client";

import Reveal from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import testimonials from "../data/testimonials.json";

const ease = [0.16, 1, 0.3, 1] as const;

function Testimonial() {
	const [current, setCurrent] = useState(0);
	const [direction, setDirection] = useState(1);
	const testimony = testimonials[current];
	const total = testimonials.length;

	function goTo(index: number) {
		if (index < 0 || index >= total || index === current) return;
		setDirection(index > current ? 1 : -1);
		setCurrent(index);
	}

	return (
		<section
			aria-labelledby="testimonial-heading"
			aria-roledescription="carousel"
			className="bg-white py-20 sm:py-28"
			onKeyDown={(event) => {
				if (event.key === "ArrowRight") goTo(current + 1);
				if (event.key === "ArrowLeft") goTo(current - 1);
			}}
		>
			<div className="content-wrapper">
				<div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
					<div>
						<h2
							id="testimonial-heading"
							className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-[#0e132a] sm:text-5xl"
						>
							What our clients say about us
						</h2>
						<p className="m-0 mt-4 max-w-sm text-base font-normal leading-7 text-neutral-600">
							Construction, logistics, oil and gas: teams across industries run
							their work on Macgee machines.
						</p>

						<ul
							className="m-0 mt-10 hidden list-none flex-col gap-1 p-0 lg:flex"
							aria-label="Choose a client"
						>
							{testimonials.map((item, index) => {
								const isActive = index === current;
								return (
									<li key={item.id}>
										<button
											type="button"
											onClick={() => goTo(index)}
											aria-current={isActive}
											className={cn(
												"flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors",
												isActive
													? "bg-[#0e132a] text-white"
													: "text-neutral-600 hover:bg-neutral-100 hover:text-[#0e132a]"
											)}
										>
											<span className="text-sm font-semibold">
												{item.name.trim()}
											</span>
											<span
												className={cn(
													"text-xs font-normal",
													isActive ? "text-white/60" : "text-neutral-400"
												)}
											>
												{item.profession}
											</span>
										</button>
									</li>
								);
							})}
						</ul>
					</div>

					<Reveal delay={80} className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0e132a] p-8 text-white sm:p-12">
						<Quote
							aria-hidden
							className="h-12 w-12 text-brand"
							strokeWidth={1.5}
						/>

						<div aria-live="polite" className="relative mt-8 flex-1">
							<AnimatePresence mode="wait" initial={false} custom={direction}>
								<motion.figure
									key={testimony.id}
									custom={direction}
									initial={{ opacity: 0, x: direction * 32, filter: "blur(6px)" }}
									animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
									exit={{ opacity: 0, x: direction * -32, filter: "blur(6px)" }}
									transition={{ duration: 0.45, ease }}
									className="m-0"
								>
									<blockquote className="m-0 text-xl font-medium leading-relaxed text-white sm:text-2xl sm:leading-[1.5]">
										{testimony.content}
									</blockquote>
									<figcaption className="mt-8 flex items-center gap-4">
										<span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-sm font-semibold text-white">
											{testimony.name.trim().charAt(0)}
										</span>
										<span>
											<span className="block text-base font-semibold text-white">
												{testimony.name.trim()}
											</span>
											<span className="block text-sm font-normal text-[#b9c0d9]">
												{testimony.profession}
											</span>
										</span>
									</figcaption>
								</motion.figure>
							</AnimatePresence>
						</div>

						<div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
							<p className="m-0 text-sm font-semibold tabular-nums text-[#b9c0d9]">
								<span className="text-white">
									{String(current + 1).padStart(2, "0")}
								</span>{" "}
								/ {String(total).padStart(2, "0")}
							</p>
							<div className="flex gap-2">
								<button
									type="button"
									onClick={() => goTo(current - 1)}
									disabled={current === 0}
									aria-label="Previous testimonial"
									className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0e132a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:bg-transparent disabled:hover:text-white"
								>
									<ArrowLeft className="h-4 w-4" />
								</button>
								<button
									type="button"
									onClick={() => goTo(current + 1)}
									disabled={current === total - 1}
									aria-label="Next testimonial"
									className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
								>
									<ArrowRight className="h-4 w-4" />
								</button>
							</div>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

export default Testimonial;
