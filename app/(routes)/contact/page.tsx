import ContactForm from "@/components/forms/contact-form";
import PageWrapper from "@/components/layout/page-wrapper";
import Wrapper from "@/components/layout/wrapper";
import Reveal from "@/components/motion/reveal";
import { CONTACT, MAPS_URL } from "@/lib/site-contact";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import MapWrapper from "./mapClient";

export const metadata: Metadata = {
	title: "Contact us | MacGee Trucks and Equipment",
	description:
		"Call, email or visit MacGee Trucks and Equipment in Osubi, Delta State, for quotes on trucks, heavy equipment and parts.",
};

const METHODS = [
	{
		icon: Phone,
		title: "Call our sales team",
		detail: CONTACT.phones[0].label,
		note: `Also ${CONTACT.phones[1].label}`,
		href: CONTACT.phones[0].href,
		action: "Call now",
	},
	{
		icon: Mail,
		title: "Email us",
		detail: CONTACT.email,
		note: "Send us your query anytime",
		href: `mailto:${CONTACT.email}`,
		action: "Write an email",
	},
	{
		icon: MapPin,
		title: "Visit the yard",
		detail: CONTACT.address.line,
		note: CONTACT.address.city,
		href: MAPS_URL,
		action: "Get directions",
		external: true,
	},
];

const Contact = () => {
	return (
		<Wrapper>
			<PageWrapper
				page="Contact us"
				path="/contact"
				description="Tell us the machine or part you need. Call, email or visit and our team will help you find the right fit."
			>
				{/* Ways to reach us */}
				<section className="bg-white pt-16 sm:pt-20">
					<div className="content-wrapper">
						<ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
							{METHODS.map((method, index) => {
								const Icon = method.icon;
								return (
									<Reveal as="li" key={method.title} delay={index * 80}>
										<a
											href={method.href}
											target={method.external ? "_blank" : undefined}
											rel={method.external ? "noreferrer" : undefined}
											className="group flex h-full flex-col rounded-3xl border border-neutral-200 p-6 transition-[border-color,box-shadow] duration-300 hover:border-neutral-300 hover:shadow-[0_24px_48px_-32px_rgba(14,19,42,0.45)] sm:p-7"
										>
											<span className="grid h-12 w-12 place-items-center rounded-full bg-[#0e132a] text-white transition-colors group-hover:bg-brand">
												<Icon className="h-5 w-5" />
											</span>
											<span className="mt-6 block text-sm font-normal text-neutral-500">
												{method.title}
											</span>
											<span className="mt-1 block break-words text-base font-semibold xl:text-lg text-[#0e132a]">
												{method.detail}
											</span>
											<span className="mt-1 block text-sm font-normal text-neutral-500">
												{method.note}
											</span>
											<span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
												{method.action}
												<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
											</span>
										</a>
									</Reveal>
								);
							})}
						</ul>
					</div>
				</section>

				{/* Form */}
				<section className="bg-white py-16 sm:py-20">
					<div className="content-wrapper grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
						<Reveal>
							<h2 className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-[#0e132a] sm:text-5xl">
								Send us a message
							</h2>
							<p className="m-0 mt-4 max-w-md text-base font-normal leading-7 text-neutral-600">
								Include the machine or part, the model or part number if you have
								it, and where it needs to be delivered. The more detail, the faster
								we can quote.
							</p>
							<dl className="m-0 mt-10 space-y-5 border-t border-neutral-200 pt-8">
								<div className="flex gap-4">
									<Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
									<div>
										<dt className="text-sm font-semibold text-[#0e132a]">Opening hours</dt>
										<dd className="m-0 mt-1 text-sm font-normal text-neutral-600">
											{CONTACT.hours}
										</dd>
									</div>
								</div>
								<div className="flex gap-4">
									<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
									<div>
										<dt className="text-sm font-semibold text-[#0e132a]">US office</dt>
										<dd className="m-0 mt-1 text-sm font-normal text-neutral-600">
											{CONTACT.usOffice}
										</dd>
									</div>
								</div>
							</dl>
						</Reveal>
						<Reveal delay={100} className="rounded-3xl bg-[#f4f5f7] p-6 sm:p-10">
							<ContactForm />
						</Reveal>
					</div>
				</section>

				{/* Map */}
				<section className="bg-white pb-20 sm:pb-28">
					<Reveal className="content-wrapper">
						<MapWrapper />
					</Reveal>
				</section>
			</PageWrapper>
		</Wrapper>
	);
};

export default Contact;
