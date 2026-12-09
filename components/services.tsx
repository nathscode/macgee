import Reveal from "@/components/motion/reveal";
import SmartImage from "@/components/ui/smart-image";
import { Cog, Truck, Wrench } from "lucide-react";

const SERVICES = [
	{
		icon: Truck,
		title: "Sales of new and used trucks & equipment",
		text: "New and reconditioned trucks are available at your fingertips. Our monsters are powerful, strong, and tough to fit any challenge.",
	},
	{
		icon: Cog,
		title: "Sales of truck and equipment parts",
		text: "Find reliable and readily available parts backed by Macgee service. We provide you with the best possible use of our parts.",
	},
	{
		icon: Wrench,
		title: "Keep your equipment running",
		text: "Maintenance and repairs are available during the time of warranties.",
	},
];

function Services() {
	return (
		<section
			aria-labelledby="services-heading"
			id="services"
			className="scroll-mt-20 bg-[#0b0f22] py-20 sm:py-28"
		>
			<div className="content-wrapper">
				<div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<Reveal className="relative">
						<SmartImage
							src="/assets/images/optimized/about-hero.webp"
							alt="Rear view of a Caterpillar excavator"
							fill
							tone="dark"
							sizes="(min-width: 1024px) 560px, 100vw"
							wrapperClassName="aspect-[4/5] w-full rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]"
							className="object-cover"
						/>
						<div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] sm:inset-x-6 sm:bottom-6">
							<p className="m-0 text-sm font-semibold leading-snug text-[#0e132a]">
								Every machine is serviced and inspected before delivery.
							</p>
							<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white">
								<Wrench className="h-4 w-4" />
							</span>
						</div>
					</Reveal>

					<div>
						<h2
							id="services-heading"
							className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
						>
							Our services
						</h2>
						<p className="m-0 mt-4 max-w-md text-base font-normal leading-7 text-[#b9c0d9]">
							We provide new or fairly used earthwork machinery and parts.
						</p>

						<ul className="m-0 mt-10 list-none divide-y divide-white/10 border-y border-white/10 p-0">
							{SERVICES.map((service, index) => {
								const Icon = service.icon;
								return (
									<Reveal
										as="li"
										key={service.title}
										delay={index * 90}
										className="group flex gap-5 py-6 sm:gap-6"
									>
										<span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
											<Icon className="h-5 w-5" strokeWidth={1.75} />
										</span>
										<div>
											<h3 className="m-0 text-lg font-semibold leading-snug text-white">
												{service.title}
											</h3>
											<p className="m-0 mt-2 max-w-md text-sm font-normal leading-6 text-[#b9c0d9]">
												{service.text}
											</p>
										</div>
									</Reveal>
								);
							})}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Services;
