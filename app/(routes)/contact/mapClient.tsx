import { CONTACT, MAPS_URL } from "@/lib/site-contact";
import { ArrowUpRight } from "lucide-react";

/**
 * Lightweight embedded map. Replaces the react-leaflet map, which crashed with
 * "Map container is already initialized" under React 19 (react-leaflet 4 does
 * not support React 19's double-mount in development) and shipped ~150 KB of
 * map JavaScript. The iframe is lazy, so it costs nothing until scrolled to.
 */
const MapWrapper = () => {
	const { lat, lng } = CONTACT.coordinates;
	const delta = 0.02;
	const bbox = [lng - delta, lat - delta, lng + delta, lat + delta].join(",");
	const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;

	return (
		<div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100">
			<iframe
				title="Map showing MacGee Trucks and Equipment in Osubi, Delta State"
				src={src}
				loading="lazy"
				referrerPolicy="no-referrer-when-downgrade"
				className="block h-[360px] w-full border-0 sm:h-[440px]"
			/>
			<a
				href={MAPS_URL}
				target="_blank"
				rel="noreferrer"
				className="group absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#0e132a] shadow-[0_12px_28px_-12px_rgba(14,19,42,0.5)] transition-transform hover:scale-[1.03]"
			>
				Get directions
				<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
			</a>
		</div>
	);
};

export default MapWrapper;
