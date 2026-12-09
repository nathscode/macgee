import Reveal from "@/components/motion/reveal";
import Image from "next/image";

const PARTNERS = [
	{ name: "Caterpillar", src: "/assets/images/partners/caterpillar.svg" },
	{ name: "Toshiba", src: "/assets/images/partners/toshiba.svg" },
	{ name: "Volvo", src: "/assets/images/partners/volvo.svg" },
	{ name: "Siemens", src: "/assets/images/partners/siemens.svg" },
	{ name: "Detroit Diesel", src: "/assets/images/partners/detroit.svg" },
	{ name: "Schneider Electric", src: "/assets/images/partners/schneider.svg" },
	{ name: "Mitsubishi", src: "/assets/images/partners/mitsubishi.svg" },
	{ name: "General Electric", src: "/assets/images/partners/general.svg" },
	{ name: "Mack Trucks", src: "/assets/images/partners/mack.svg" },
	{ name: "Bomag", src: "/assets/images/partners/bomag.svg" },
	{ name: "Cummins", src: "/assets/images/partners/cummins.svg" },
	{ name: "PAI Industries", src: "/assets/images/partners/pai.svg" },
	{ name: "Thermochill", src: "/assets/images/partners/thermochill.png" },
	{ name: "Dynapac", src: "/assets/images/partners/dynapac.png" },
	{ name: "Power Generation", src: "/assets/images/partners/power.png" },
];

const Partners = () => {
	return (
		<section
			aria-labelledby="partners-heading"
			className="bg-white py-20 sm:py-28"
		>
			<div className="content-wrapper">
				<div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
					<div className="lg:pt-4">
						<h2
							id="partners-heading"
							className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-[#0e132a] sm:text-5xl"
						>
							Built on brands you already trust
						</h2>
						<p className="m-0 mt-5 max-w-md text-base font-normal leading-7 text-neutral-600">
							At Macgee, our primary focus lies in delivering exceptional
							quality and unmatched durability. With a view to fulfilling your
							exacting demands, we have partnered with renowned brands.
						</p>
						<p className="m-0 mt-8 text-sm font-semibold text-[#0e132a]">
							<span className="tabular-nums text-brand">
								{PARTNERS.length}
							</span>{" "}
							global manufacturers
						</p>
					</div>

					<Reveal delay={100}>
					<ul className="m-0 grid list-none grid-cols-2 border-l border-t border-neutral-200 p-0 sm:grid-cols-3 lg:grid-cols-5">
						{PARTNERS.map((partner) => (
							<li
								key={partner.name}
								className="group flex aspect-[3/2] items-center justify-center border-b border-r border-neutral-200 p-5 transition-colors duration-300 hover:bg-neutral-50"
							>
								<Image
									src={partner.src}
									alt={partner.name}
									title={partner.name}
									width={140}
									height={64}
									loading="lazy"
									unoptimized
									className="h-10 w-auto max-w-full object-contain opacity-80 transition-[opacity,transform] duration-300 group-hover:scale-105 group-hover:opacity-100 sm:h-12"
								/>
							</li>
						))}
					</ul>
					</Reveal>
				</div>
			</div>
		</section>
	);
};

export default Partners;
