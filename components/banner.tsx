import { CONTACT } from "@/lib/site-contact";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

const STATS = [
	{ value: "17+", label: "Years in business" },
	{ value: "2,000+", label: "Trucks and parts sold" },
	{ value: "200+", label: "Satisfied customers" },
];

const delay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

/** One headline line that slides up from behind a mask. */
function Line({
	children,
	ms,
	className,
}: {
	children: ReactNode;
	ms: number;
	className?: string;
}) {
	return (
		<span className="block overflow-hidden pb-[0.08em]">
			<span className={`hero-line block ${className ?? ""}`} style={delay(ms)}>
				{children}
			</span>
		</span>
	);
}

function Banner() {
	return (
		<section
			aria-labelledby="hero-heading"
			className="relative isolate overflow-hidden bg-[#0b0f22]"
		>
			{/* Photo wipes in from the right, then settles. */}
			<div className="hero-wipe absolute inset-0 -z-10">
				<Image
					src="/assets/images/optimized/hero.webp"
					alt="Caterpillar 320C excavator in the MacGee yard"
					fill
					priority
					fetchPriority="high"
					quality={70}
					sizes="100vw"
					className="hero-settle object-cover object-[70%_center]"
				/>
				<div className="absolute inset-0 bg-gradient-to-r from-[#0b0f22] via-[#0b0f22]/80 to-[#0b0f22]/10" />
				<div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0b0f22] to-transparent" />
				<div className="absolute inset-0 bg-[#0b0f22]/55 md:hidden" />
			</div>

			{/* Phones: height follows the content (no forced full screen). Larger
			    screens: fill the screen below the header, max 820px. */}
			<div className="content-wrapper flex flex-col pb-8 pt-12 sm:pt-16 md:min-h-[min(calc(100svh-112px),820px)] md:pt-20">
				{/* Primary group: headline, support line, actions */}
				<div className="my-auto max-w-3xl">
					<h1
						id="hero-heading"
						className="m-0 font-display uppercase leading-[0.92] text-white"
					>
						<Line
							ms={250}
							className="text-[clamp(1rem,1.6vw,1.375rem)] font-medium normal-case tracking-[0.01em] text-[#c9cfe3] [font-variation-settings:'wdth'_100]"
						>
							New &amp; used
						</Line>
						<Line
							ms={370}
							className="mt-2 text-[clamp(3rem,8vw,7rem)] font-extrabold tracking-[-0.02em] [font-variation-settings:'wdth'_125]"
						>
							Trucks{" "}
							<span className="font-light text-white/60 [font-variation-settings:'wdth'_75]">&amp;</span>
						</Line>
						<Line
							ms={490}
							className="text-[clamp(1.75rem,5.2vw,4.6rem)] font-extrabold tracking-[-0.01em] text-brand [font-variation-settings:'wdth'_112]"
						>
							Heavy equipment
						</Line>
					</h1>

					<p
						className="hero-rise m-0 mt-6 max-w-md text-sm font-normal leading-6 text-[#aab2cf] sm:text-[15px] sm:leading-7"
						style={delay(700)}
					>
						Earthmoving machinery, trucks, parts and attachments for
						construction, oil and gas and logistics teams across Nigeria.
					</p>

					<div
						className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
						style={delay(820)}
					>
						<Link
							href="/inventory"
							className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
						>
							Browse inventory
							<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
						</Link>
						<a
							href={CONTACT.phones[0].href}
							className="group inline-flex items-center gap-2.5 text-sm font-semibold text-white"
						>
							<span className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#0b0f22]">
								<Phone className="h-4 w-4" />
							</span>
							<span className="leading-tight">
								<span className="block text-xs font-normal text-[#8e97b8]">
									Talk to sales
								</span>
								<span className="block tabular-nums">{CONTACT.phones[0].label}</span>
							</span>
						</a>
					</div>
				</div>

				{/* Secondary group: proof, set apart at the bottom */}
				<dl
					className="hero-rise m-0 mt-10 grid max-w-xl md:mt-14 grid-cols-3 gap-6 border-t border-white/10 pt-5"
					style={delay(960)}
				>
					{STATS.map((stat) => (
						<div key={stat.label} className="flex flex-col-reverse justify-end">
							<dt className="mt-1 text-[11px] font-normal leading-4 text-[#8e97b8] sm:text-xs">
								{stat.label}
							</dt>
							<dd className="m-0 font-display text-xl font-bold tabular-nums text-white [font-variation-settings:'wdth'_112] sm:text-2xl">
								{stat.value}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}

export default Banner;
