import Reveal from "@/components/motion/reveal";
import PageWrapper from "@/components/layout/page-wrapper";
import Wrapper from "@/components/layout/wrapper";
import SmartImage from "@/components/ui/smart-image";
import { CONTACT } from "@/lib/site-contact";
import {
	ArrowUpRight,
	Compass,
	Globe2,
	PackageCheck,
	Search,
	Target,
	Truck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "About us | MacGee Trucks and Equipment",
	description:
		"MacGee Trucks and Equipment has supplied new and used earthmoving machinery, trucks and parts in Nigeria since 2007.",
};

const MILESTONES = [
	{
		year: "2007",
		title: "Founded as Macid Autos and Equipment",
		text: "Registered with the Corporate Affairs Commission to meet the import and supply needs of the Nigerian market.",
	},
	{
		year: "2020",
		title: "Rebranded as MacGee Trucks and Equipment",
		text: "Re-engineered and incorporated to become a service leader in the auto and equipment supply chain.",
	},
	{
		year: "Today",
		title: "Warri headquarters and a US office",
		text: "Headquartered in Warri, Delta State, with a US office in Columbia, Maryland.",
	},
];

const STATS = [
	{ value: "17+", label: "Years in business" },
	{ value: "2,000+", label: "Trucks and parts sold" },
	{ value: "3,000+", label: "Equipment sold" },
	{ value: "200+", label: "Satisfied customers" },
];

const SERVICES = [
	{
		icon: Truck,
		title: "Buying, selling, importing and exporting",
		text: "Excavators, wheel loaders, crawlers, dozers, loaders, backhoes, track loaders, graders, compactors and heavy lift equipment.",
	},
	{
		icon: PackageCheck,
		title: "Genuine parts",
		text: "New and refurbished parts for the machines we sell and the fleets our clients already run.",
	},
	{
		icon: Globe2,
		title: "Domestic and international logistics",
		text: "We help clients move equipment from manufacturers including Caterpillar, Mack, Volvo, Bobcat, Dynapac, Bomag, PAI, Mitsubishi Electric, Toshiba, General Electric, JCB and John Deere.",
	},
	{
		icon: Search,
		title: "On-site inspections worldwide",
		text: "We travel to inspect and purchase the highest-quality equipment at the best price for our customers.",
	},
];

function SectionHeading({
	title,
	text,
	tone = "light",
}: {
	title: string;
	text?: string;
	tone?: "light" | "dark";
}) {
	return (
		<Reveal>
			<h2
				className={`m-0 text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl ${
					tone === "dark" ? "text-white" : "text-[#0e132a]"
				}`}
			>
				{title}
			</h2>
			{text ? (
				<p
					className={`m-0 mt-4 max-w-xl text-base font-normal leading-7 ${
						tone === "dark" ? "text-[#b9c0d9]" : "text-neutral-600"
					}`}
				>
					{text}
				</p>
			) : null}
		</Reveal>
	);
}

function About() {
	return (
		<Wrapper>
			<PageWrapper
				page="About us"
				path="/about"
				description="An equipment solution company supplying earthmoving machinery, trucks and parts since 2007."
			>
				{/* Who we are */}
				<section className="bg-white py-20 sm:py-28">
					<div className="content-wrapper grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
						<div>
							<SectionHeading title="Performance, availability and your needs come first" />
							<Reveal delay={80}>
								<p className="m-0 mt-6 text-base font-normal leading-8 text-neutral-600">
									MacGee Trucks and Equipment was founded with the belief that
									performance, availability, and meeting our customers&rsquo;
									needs are paramount to our business. We maintain a commitment
									to technological innovation to retain our leadership in a
									highly competitive global marketplace.
								</p>
								<p className="m-0 mt-4 text-base font-normal leading-8 text-neutral-600">
									Our customers expect high-class power machinery and equipment
									that provides unique capabilities, meets exacting
									specifications, and performs with reliable precision. We steer
									them toward the product configuration that fits their specific
									needs.
								</p>
							</Reveal>
						</div>
						<Reveal delay={120}>
							<SmartImage
								src="/assets/images/optimized/about-hero.webp"
								alt="Caterpillar excavator ready for delivery"
								fill
								sizes="(min-width: 1024px) 560px, 100vw"
								wrapperClassName="aspect-[4/3] w-full rounded-3xl lg:aspect-[5/4]"
								className="object-cover"
							/>
						</Reveal>
					</div>

					{/* Stats */}
					<div className="content-wrapper mt-16 sm:mt-20">
						<Reveal>
							<dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 lg:grid-cols-4">
								{STATS.map((stat) => (
									<div
										key={stat.label}
										className="flex flex-col-reverse justify-end bg-white p-6 sm:p-8"
									>
										<dt className="mt-2 text-sm font-normal text-neutral-500">
											{stat.label}
										</dt>
										<dd className="m-0 text-3xl font-bold tabular-nums tracking-tight text-[#0e132a] sm:text-5xl">
											{stat.value}
										</dd>
									</div>
								))}
							</dl>
						</Reveal>
					</div>
				</section>

				{/* Our story */}
				<section className="bg-[#0e132a] py-20 sm:py-28">
					<div className="content-wrapper">
						<SectionHeading
							tone="dark"
							title="Our story"
							text="From an import business in 2007 to an equipment partner for construction, oil and gas and logistics teams."
						/>
						<ol className="m-0 mt-14 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-8">
							{MILESTONES.map((milestone, index) => (
								<Reveal
									as="li"
									key={milestone.year}
									delay={index * 100}
									className="border-t border-white/15 pt-6"
								>
									<p className="m-0 text-4xl font-bold tabular-nums tracking-tight text-brand">
										{milestone.year}
									</p>
									<h3 className="m-0 mt-4 text-lg font-semibold leading-snug text-white">
										{milestone.title}
									</h3>
									<p className="m-0 mt-2 text-sm font-normal leading-6 text-[#b9c0d9]">
										{milestone.text}
									</p>
								</Reveal>
							))}
						</ol>
					</div>
				</section>

				{/* Vision and mission */}
				<section className="bg-[#f4f5f7] py-20 sm:py-28">
					<div className="content-wrapper grid gap-6 md:grid-cols-2">
						<Reveal className="rounded-3xl bg-white p-8 sm:p-10">
							<span className="grid h-12 w-12 place-items-center rounded-full bg-[#0e132a] text-white">
								<Compass className="h-5 w-5" />
							</span>
							<h2 className="m-0 mt-8 text-2xl font-bold text-[#0e132a] sm:text-3xl">
								Our vision
							</h2>
							<p className="m-0 mt-3 text-base font-normal leading-7 text-neutral-600">
								To be a leading global equipment supplier committed to enhancing
								our services and products.
							</p>
						</Reveal>
						<Reveal delay={100} className="rounded-3xl bg-brand p-8 text-white sm:p-10">
							<span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand">
								<Target className="h-5 w-5" />
							</span>
							<h2 className="m-0 mt-8 text-2xl font-bold text-white sm:text-3xl">
								Our mission
							</h2>
							<p className="m-0 mt-3 text-base font-normal leading-7 text-white/90">
								To be acknowledged as the top supplier of high-quality new and
								used equipment, parts, and service support to the earth-moving
								business globally.
							</p>
						</Reveal>
					</div>
				</section>

				{/* What we do */}
				<section className="bg-white py-20 sm:py-28">
					<div className="content-wrapper grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
						<div className="lg:sticky lg:top-28 lg:self-start">
							<SectionHeading
								title="Products and services"
								text="A comprehensive range of services, backed by sales consultants who stay with you from the first call to delivery."
							/>
							<Reveal delay={80}>
								<Link
									href="/inventory"
									className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#0e132a] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
								>
									See what is in stock
									<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
								</Link>
							</Reveal>
						</div>
						<ul className="m-0 list-none divide-y divide-neutral-200 border-y border-neutral-200 p-0">
							{SERVICES.map((service, index) => {
								const Icon = service.icon;
								return (
									<Reveal
										as="li"
										key={service.title}
										delay={index * 80}
										className="flex gap-5 py-7"
									>
										<span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-neutral-100 text-brand">
											<Icon className="h-5 w-5" />
										</span>
										<div>
											<h3 className="m-0 text-lg font-semibold text-[#0e132a]">
												{service.title}
											</h3>
											<p className="m-0 mt-2 text-sm font-normal leading-6 text-neutral-600">
												{service.text}
											</p>
										</div>
									</Reveal>
								);
							})}
						</ul>
					</div>
				</section>

				{/* CEO's corner */}
				<section className="bg-[#0e132a] py-20 sm:py-28">
					<div className="content-wrapper grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
						<Reveal className="lg:sticky lg:top-28">
							<SmartImage
								src="/assets/images/optimized/ceo.webp"
								alt="Mark Aghogho Rhima, Chief Executive Officer of MacGee"
								fill
								tone="dark"
								sizes="(min-width: 1024px) 480px, 100vw"
								wrapperClassName="aspect-[4/3] w-full rounded-3xl"
								className="object-cover"
							/>
							<div className="mt-5">
								<p className="m-0 text-lg font-semibold text-white">
									Mr. Mark Aghogho Rhima
								</p>
								<p className="m-0 text-sm font-normal text-[#b9c0d9]">
									Chief Executive Officer
								</p>
							</div>
						</Reveal>
						<div>
							<SectionHeading tone="dark" title="CEO's corner" />
							<Reveal delay={80} className="mt-6 space-y-4">
								<p className="m-0 text-base font-normal leading-8 text-[#c9cfe3]">
									Mr. Mark is an expert in supply chain management with knowledge
									of procuring vehicles, trucks, equipment, and logistics. He
									graduated in Nigeria with a Bachelor of Business Administration
									from the University of Lagos.
								</p>
								<p className="m-0 text-base font-normal leading-8 text-[#c9cfe3]">
									Between 2002 and 2007 he worked as a sales executive and
									security officer at SELCO Building Material Company in
									Manchester, United Kingdom. He started his business journey in
									the automotive sector with Bill Lyons Crushers Incorporated,
									New Haven, New York, where he gained substantial knowledge in
									the sales, repair, and maintenance of trucks, heavy-duty
									machinery, and earth-moving machinery.
								</p>
								<p className="m-0 text-base font-normal leading-8 text-[#c9cfe3]">
									To meet the import and supply needs of the Nigerian market, he
									established MACID Autos and Equipment Company in 2007, later
									re-engineered and incorporated as MacGee Trucks and Equipment
									to serve the growing needs of clients in the oil and gas
									industry and to deepen partnerships with dealers worldwide.
								</p>
								<p className="m-0 border-t border-white/10 pt-5 text-sm font-normal leading-7 text-[#b9c0d9]">
									Partners include Cat, Mack, Caledonia Diesel, Leon Equipment,
									Weaco, Fiori, Cummins Diesel, 3fold Trucks &amp; Equipment, Pete
									Global Heavy Equipment, Thompson Pumps, GE, Mitsubishi
									Electric, Toshiba, Shelton Motors (UK) and Thermo Chill (South
									Africa).
								</p>
							</Reveal>
						</div>
					</div>
				</section>

				{/* Next step */}
				<section className="bg-white py-16 sm:py-20">
					<Reveal className="content-wrapper">
						<div className="flex flex-col gap-6 rounded-3xl border border-neutral-200 p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
							<div>
								<h2 className="m-0 text-2xl font-bold text-[#0e132a] sm:text-3xl">
									Ready to find your next machine?
								</h2>
								<p className="m-0 mt-2 text-base font-normal text-neutral-600">
									Visit us at {CONTACT.address.line}, {CONTACT.address.city}.
								</p>
							</div>
							<Link
								href="/contact"
								className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
							>
								Contact our team
								<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
							</Link>
						</div>
					</Reveal>
				</section>
			</PageWrapper>
		</Wrapper>
	);
}

export default About;
