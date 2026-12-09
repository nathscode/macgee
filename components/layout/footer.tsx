import { CONTACT, MAPS_URL, NAV_LINKS } from "@/lib/site-contact";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { cacheLife } from "next/cache";
import Link from "next/link";

const EXPLORE_LINKS = [
	...NAV_LINKS.filter((link) => link.href !== "/"),
	{ href: "/#services", label: "Our services" },
	{ href: "/#faq", label: "FAQ" },
];

/** Cached so the footer can be part of the prerendered static shell. */
async function CopyrightYear() {
	"use cache";
	cacheLife("days");
	return <>{new Date().getFullYear()}</>;
}

function Footer() {

	return (
		<footer className="bg-[#0b0f22] text-[#b9c0d9]">
			<div className="content-wrapper">
				{/* Call to action */}
				<div className="flex flex-col gap-8 border-b border-white/10 py-14 md:flex-row md:items-center md:justify-between">
					<div>
						<h2 className="m-0 max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
							Need a machine or a part? Talk to our team.
						</h2>
						<p className="m-0 mt-3 text-base font-normal text-[#b9c0d9]">
							{CONTACT.hours}
						</p>
					</div>
					<div className="flex flex-col gap-3 sm:flex-row">
						<a
							href={CONTACT.phones[0].href}
							className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold tabular-nums text-white transition-colors hover:border-white hover:bg-white hover:text-[#0e132a]"
						>
							<Phone className="h-4 w-4" />
							{CONTACT.phones[0].label}
						</a>
						<Link
							href="/contact"
							className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
						>
							Get a quote
							<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
					</div>
				</div>

				{/* Columns */}
				<div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr]">
					<div>
						<Link
							href="/"
							className="inline-flex rounded-xl bg-white px-3 py-2"
							aria-label="MacGee Trucks and Equipment home"
						>
							<Image
								src="/assets/images/logo/macgee.jpeg"
								alt="MacGee Trucks and Equipment"
								width={153}
								height={94}
								className="h-12 w-auto"
							/>
						</Link>
						<p className="m-0 mt-6 max-w-sm text-sm font-normal leading-7 text-[#b9c0d9]">
							For over 17 years, Macgee trucks and equipment have built a
							reputation around Nigeria for offering only the highest quality
							earthmoving machinery, parts, trucks, and attachments to our
							valued customers.
						</p>
					</div>

					<nav aria-label="Footer">
						<h3 className="m-0 text-sm font-semibold text-white">Explore</h3>
						<ul className="m-0 mt-5 list-none space-y-3 p-0">
							{EXPLORE_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-[#b9c0d9] transition-colors hover:text-white"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div>
						<h3 className="m-0 text-sm font-semibold text-white">Visit or reach us</h3>
						<ul className="m-0 mt-5 list-none space-y-4 p-0 text-sm">
							<li>
								<a
									href={MAPS_URL}
									target="_blank"
									rel="noreferrer"
									className="flex gap-3 transition-colors hover:text-white"
								>
									<MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
									<span>
										{CONTACT.address.line}
										<br />
										{CONTACT.address.city}
									</span>
								</a>
							</li>
							{CONTACT.phones.map((phone) => (
								<li key={phone.href}>
									<a
										href={phone.href}
										className="flex items-center gap-3 tabular-nums transition-colors hover:text-white"
									>
										<Phone className="h-4 w-4 shrink-0 text-brand" />
										{phone.label}
									</a>
								</li>
							))}
							<li>
								<a
									href={`mailto:${CONTACT.email}`}
									className="flex items-center gap-3 break-all transition-colors hover:text-white"
								>
									<Mail className="h-4 w-4 shrink-0 text-brand" />
									{CONTACT.email}
								</a>
							</li>
							<li className="flex items-center gap-3">
								<Clock className="h-4 w-4 shrink-0 text-brand" />
								{CONTACT.hours}
							</li>
						</ul>
					</div>
				</div>

				<div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-[#8e97b8] sm:flex-row sm:items-center sm:justify-between">
					<p className="m-0 text-xs font-normal text-[#8e97b8]">
						&copy; <CopyrightYear /> MacGee Trucks and Equipment. All rights reserved.
					</p>
					<p className="m-0 text-xs font-normal text-[#8e97b8]">
						US office: {CONTACT.usOffice}
					</p>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
