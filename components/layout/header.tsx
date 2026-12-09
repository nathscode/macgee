"use client";

import { CONTACT, NAV_LINKS, isActivePath } from "@/lib/site-contact";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

function Logo() {
	return (
		<Link
			href="/"
			title="MacGee Trucks and Equipment"
			rel="home"
			className="flex shrink-0 items-center"
		>
			<Image
				src="/assets/images/logo/macgee.jpeg"
				alt="MacGee Trucks and Equipment"
				width={153}
				height={94}
				priority
				className="h-11 w-auto sm:h-12"
			/>
		</Link>
	);
}

function TopBar() {
	return (
		<div className="hidden bg-[#0e132a] text-[13px] text-[#b9c0d9] md:block">
			<div className="content-wrapper flex h-10 items-center justify-between gap-6">
				<div className="flex items-center gap-6">
					<a
						href={`mailto:${CONTACT.email}`}
						className="inline-flex items-center gap-2 transition-colors hover:text-white"
					>
						<Mail className="h-3.5 w-3.5 text-brand" />
						{CONTACT.email}
					</a>
					<a
						href={CONTACT.phones[0].href}
						className="inline-flex items-center gap-2 transition-colors hover:text-white"
					>
						<Phone className="h-3.5 w-3.5 text-brand" />
						{CONTACT.phones[0].label}
					</a>
				</div>
				<div className="flex items-center gap-6">
					<span className="hidden items-center gap-2 lg:inline-flex">
						<Clock className="h-3.5 w-3.5 text-brand" />
						{CONTACT.hours}
					</span>
					<span className="inline-flex items-center gap-2">
						<MapPin className="h-3.5 w-3.5 text-brand" />
						{CONTACT.address.city}
					</span>
				</div>
			</div>
		</div>
	);
}

const Header = () => {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	// Close the mobile menu whenever the route changes.
	useEffect(() => {
		setOpen(false);
	}, [pathname]);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Lock page scroll and allow Escape while the mobile menu is open.
	useEffect(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);

	return (
		<>
			<TopBar />
			<header
				className={cn(
					"sticky top-0 z-50 border-b bg-white transition-[box-shadow,border-color] duration-300",
					scrolled || open
						? "border-neutral-200 shadow-[0_12px_32px_-24px_rgba(14,19,42,0.45)]"
						: "border-transparent"
				)}
			>
				<div className="content-wrapper flex h-[72px] items-center justify-between gap-6">
					<Logo />

					<nav aria-label="Main" className="hidden lg:block">
						<ul className="m-0 flex list-none items-center gap-1 p-0">
							{NAV_LINKS.map((link) => {
								const active = isActivePath(pathname, link.href);
								return (
									<li key={link.href}>
										<Link
											href={link.href}
											aria-current={active ? "page" : undefined}
											className={cn(
												"relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors",
												active
													? "text-[#0e132a]"
													: "text-neutral-500 hover:text-[#0e132a]"
											)}
										>
											{link.label}
											{active ? (
												<motion.span
													layoutId="nav-active"
													className="absolute inset-x-4 -bottom-[17px] h-[3px] rounded-full bg-brand"
													transition={{ type: "spring", stiffness: 500, damping: 40 }}
												/>
											) : null}
										</Link>
									</li>
								);
							})}
						</ul>
					</nav>

					<div className="flex items-center gap-3">
						<a
							href={CONTACT.phones[0].href}
							className="hidden items-center gap-3 xl:flex"
						>
							<span className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100 text-[#0e132a]">
								<Phone className="h-4 w-4" />
							</span>
							<span className="leading-tight">
								<span className="block text-[11px] font-medium text-neutral-500">
									Call our sales team
								</span>
								<span className="block text-sm font-semibold tabular-nums text-[#0e132a]">
									{CONTACT.phones[0].label}
								</span>
							</span>
						</a>
						<Link
							href="/contact"
							className="group hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex"
						>
							Get a quote
							<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
						<button
							type="button"
							onClick={() => setOpen((value) => !value)}
							aria-expanded={open}
							aria-controls="mobile-menu"
							aria-label={open ? "Close menu" : "Open menu"}
							className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 text-[#0e132a] transition-colors hover:bg-neutral-100 lg:hidden"
						>
							{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
						</button>
					</div>
				</div>

				<AnimatePresence>
					{open ? (
						<motion.div
							id="mobile-menu"
							key="mobile-menu"
							initial={{ opacity: 0, y: -12 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -12 }}
							transition={{ duration: 0.3, ease }}
							className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-neutral-200 bg-white lg:hidden"
						>
							<nav aria-label="Mobile" className="content-wrapper py-6">
								<ul className="m-0 list-none divide-y divide-neutral-100 p-0">
									{NAV_LINKS.map((link, index) => {
										const active = isActivePath(pathname, link.href);
										return (
											<motion.li
												key={link.href}
												initial={{ opacity: 0, x: -12 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ duration: 0.35, ease, delay: 0.04 * index }}
											>
												<Link
													href={link.href}
													onClick={() => setOpen(false)}
													aria-current={active ? "page" : undefined}
													className="flex items-center justify-between py-4 text-2xl font-semibold text-[#0e132a]"
												>
													{link.label}
													{active ? (
														<span className="h-2 w-2 rounded-full bg-brand" />
													) : null}
												</Link>
											</motion.li>
										);
									})}
								</ul>

								<Link
									href="/contact"
									onClick={() => setOpen(false)}
									className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-base font-semibold text-white"
								>
									Get a quote
									<ArrowUpRight className="h-4 w-4" />
								</Link>

								<div className="mt-8 space-y-3 rounded-2xl bg-neutral-50 p-5 text-sm text-neutral-600">
									<a
										href={CONTACT.phones[0].href}
										className="flex items-center gap-3 font-semibold text-[#0e132a]"
									>
										<Phone className="h-4 w-4 text-brand" />
										{CONTACT.phones[0].label}
									</a>
									<a
										href={`mailto:${CONTACT.email}`}
										className="flex items-center gap-3 break-all"
									>
										<Mail className="h-4 w-4 shrink-0 text-brand" />
										{CONTACT.email}
									</a>
									<p className="m-0 flex items-start gap-3 text-sm font-normal leading-6 text-neutral-600">
										<MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" />
										{CONTACT.address.line}, {CONTACT.address.city}
									</p>
								</div>
							</nav>
						</motion.div>
					) : null}
				</AnimatePresence>
			</header>
		</>
	);
};

export default Header;
