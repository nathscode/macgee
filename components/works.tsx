import Reveal from "@/components/motion/reveal";
import { ArrowUpRight, FileText, Handshake, Search, Truck } from "lucide-react";
import Link from "next/link";

const STEPS = [
	{
		icon: Search,
		title: "Find your truck or part",
		text: "You have a ton of options for new or used equipment and parts for your construction.",
	},
	{
		icon: FileText,
		title: "Request a price quote",
		text: "Fill out our quotation request form with some required details, specifying the truck or part you want.",
	},
	{
		icon: Handshake,
		title: "Set up a meeting",
		text: "Establish a scheduled meeting on call, by email, or on-site to discuss any special requirements and finalize sales.",
	},
	{
		icon: Truck,
		title: "On-site testing",
		text: "Get a chance to test-run and see your machinery at work.",
	},
];

function Works() {
	return (
		<section
			aria-labelledby="works-heading"
			className="relative overflow-hidden bg-[#0e132a] py-20 sm:py-28"
		>
			<div className="content-wrapper">
				<div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<h2
							id="works-heading"
							className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
						>
							How it works
						</h2>
						<p className="m-0 mt-4 max-w-md text-base font-normal leading-7 text-[#b9c0d9]">
							You don&apos;t just buy a machine, you buy experience.
						</p>
					</div>
					<Link
						href="/inventory"
						className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-95 sm:self-auto"
					>
						Start with the inventory
						<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
					</Link>
				</div>

				<ol className="relative m-0 mt-14 grid list-none gap-10 p-0 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
					{/* Connecting rail between the steps on wide screens */}
					<span
						aria-hidden
						className="absolute left-7 right-7 top-7 hidden h-px bg-gradient-to-r from-brand via-white/20 to-white/10 lg:block"
					/>
					{STEPS.map((step, index) => {
						const Icon = step.icon;
						return (
							<Reveal as="li" key={step.title} delay={index * 90} className="relative">
								<div className="flex items-center gap-4">
									<span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/15 bg-[#0e132a] text-brand transition-colors">
										<Icon className="h-6 w-6" strokeWidth={1.75} />
									</span>
									<span className="text-xs font-semibold tabular-nums tracking-wide text-[#8e97b8] lg:hidden">
										Step {index + 1} of {STEPS.length}
									</span>
								</div>
								<p className="m-0 mt-6 hidden text-xs font-semibold tabular-nums text-[#8e97b8] lg:block">
									Step {index + 1}
								</p>
								<h3 className="m-0 mt-2 text-xl font-semibold leading-snug text-white">
									{step.title}
								</h3>
								<p className="m-0 mt-3 max-w-xs text-sm font-normal leading-6 text-[#b9c0d9]">
									{step.text}
								</p>
							</Reveal>
						);
					})}
				</ol>
			</div>
		</section>
	);
}

export default Works;
