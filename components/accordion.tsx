"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const faqs = [
	{
		question: "Do you sell replacement parts?",
		answer:
			"Yes. We stock truck and heavy-equipment parts, from filters and brake components to engines and hydraulic parts. Send us your model or part number and our team will confirm availability.",
	},
	{
		question: "What does “tons” mean?",
		answer:
			"Tons refers to the operating weight of the machine. It gives you a quick idea of its size, lifting capacity and the kind of jobs it is built for.",
	},
	{
		question: "Can you deliver my purchase?",
		answer:
			"Yes. Once your quotation is reviewed and payment is confirmed, we arrange delivery to your site. We will keep you updated from dispatch to arrival.",
	},
	{
		question: "Is servicing available after purchase?",
		answer:
			"Every machine is serviced and inspected before delivery. After purchase, our technicians can continue to support you with scheduled maintenance and repairs.",
	},
	{
		question: "Can I inspect a machine before buying?",
		answer:
			"Absolutely. You are welcome to visit our yard to inspect any machine in person, or request additional photos and a detailed condition report before you commit.",
	},
	{
		question: "How do I request a quote?",
		answer:
			"Use the “Get quote” button on any listing, or contact us directly. Tell us the machine you are interested in and we will get back to you with pricing and availability.",
	},
];

const listVariants = {
	hidden: {},
	show: {
		transition: { staggerChildren: 0.07, delayChildren: 0.05 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 22 },
	show: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.45, ease: "easeOut" as const },
	},
};

function Accordion() {
	const [openIndex, setOpenIndex] = useState<number | null>(0);

	return (
		<section
			id="faq"
			className="relative scroll-mt-24 overflow-hidden bg-[#f4f5f7] py-20 sm:py-28"
		>
			<div className="content-wrapper relative">
				<div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
					<motion.div
						variants={listVariants}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true, amount: 0.3 }}
						className="lg:sticky lg:top-28 lg:self-start"
					>
						<motion.h2
							variants={itemVariants}
							className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-[#0e132a] sm:text-5xl"
						>
							Frequently asked{" "}
							<span className="text-brand">questions</span>
						</motion.h2>

						<motion.p
							variants={itemVariants}
							className="m-0 mt-4 max-w-md text-base font-normal leading-7 text-neutral-600"
						>
							Everything you need to know about buying, servicing and
							delivering your next machine.
						</motion.p>

						<motion.div
							variants={itemVariants}
							className="mt-8 overflow-hidden rounded-2xl bg-[#0e132a] p-6 text-white"
						>
							<p className="m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
								Still have a question?
							</p>
							<p className="m-0 mt-2 text-lg font-semibold leading-snug text-white">
								Our team is ready to help you find the right machine.
							</p>
							<Link
								href="/contact"
								className="group mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
							>
								Talk to our team
								<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
							</Link>
						</motion.div>
					</motion.div>

					<motion.div
						variants={listVariants}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true, amount: 0.1 }}
						className="space-y-3"
					>
						{faqs.map((faq, index) => {
							const isOpen = openIndex === index;

							return (
								<motion.div
									key={faq.question}
									variants={itemVariants}
									className={cn(
										"overflow-hidden rounded-2xl border bg-white transition-colors duration-300",
										isOpen
											? "border-brand/30 shadow-[0_20px_45px_-30px_rgba(14,19,42,0.55)]"
											: "border-neutral-200 hover:border-neutral-300"
									)}
								>
									<button
										type="button"
										onClick={() => setOpenIndex(isOpen ? null : index)}
										aria-expanded={isOpen}
										aria-controls={`faq-panel-${index}`}
										className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
									>
										<span
											className={cn(
												"shrink-0 font-mono text-xs font-semibold tabular-nums transition-colors",
												isOpen ? "text-brand" : "text-neutral-400"
											)}
										>
											{String(index + 1).padStart(2, "0")}
										</span>

										<span className="flex-1 text-base font-semibold text-[#0e132a] sm:text-lg">
											{faq.question}
										</span>

										<span
											className={cn(
												"grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300",
												isOpen
													? "bg-brand text-white"
													: "bg-neutral-100 text-neutral-500"
											)}
										>
											<motion.span
												animate={{ rotate: isOpen ? 45 : 0 }}
												transition={{ duration: 0.25, ease: "easeOut" }}
												className="grid place-items-center"
											>
												<Plus className="h-4 w-4" />
											</motion.span>
										</span>
									</button>

									<AnimatePresence initial={false}>
										{isOpen && (
											<motion.div
												key={`faq-panel-${index}`}
												id={`faq-panel-${index}`}
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: "auto", opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.3, ease: "easeOut" }}
											>
												<p className="m-0 px-5 pb-6 pl-[3.25rem] text-sm font-normal leading-7 text-neutral-500 sm:px-6 sm:pl-[3.75rem]">
													{faq.answer}
												</p>
											</motion.div>
										)}
									</AnimatePresence>
								</motion.div>
							);
						})}
					</motion.div>
				</div>
			</div>
		</section>
	);
}

export default Accordion;
