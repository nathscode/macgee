// Contact details and navigation shared by the header, footer, hero and
// contact page, so a phone number only ever has to change in one place.

export const NAV_LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/inventory", label: "Inventory" },
	{ href: "/gallery", label: "Gallery" },
	{ href: "/about", label: "About us" },
	{ href: "/contact", label: "Contact" },
] as const;

export const CONTACT = {
	email: "enquiry@macgeeequipment.com",
	phones: [
		{ label: "0703 994 5629", href: "tel:+2347039945629" },
		{ label: "0703 584 6669", href: "tel:+2347035846669" },
	],
	hours: "Mon to Fri, 8am to 6pm",
	address: {
		line: "Km 6, Osubi-Airport Road",
		city: "Osubi, Delta State, Nigeria",
	},
	usOffice: "5764 Steven Forest Road 424, Columbia, MD 21045, USA",
	// Osubi, Delta State
	coordinates: { lat: 5.5952, lng: 5.8188 },
} as const;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
	`${CONTACT.address.line}, ${CONTACT.address.city}`
)}`;

export function isActivePath(pathname: string | null, href: string) {
	if (!pathname) return false;
	if (href === "/") return pathname === "/";
	return pathname === href || pathname.startsWith(`${href}/`);
}
