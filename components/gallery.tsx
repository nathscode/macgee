import Reveal from "@/components/motion/reveal";
import SmartImage from "@/components/ui/smart-image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const PHOTOS = [
	{
		src: "/assets/images/clients/9.jpg",
		alt: "Macgee team with a client inspecting truck parts",
		className: "col-span-2 aspect-[16/9]",
		sizes: "(min-width: 1024px) 640px, 100vw",
	},
	{
		src: "/assets/images/clients/1.jpg",
		alt: "Macgee CEO with the current Governor of Delta State",
		className: "aspect-[4/5]",
		sizes: "(min-width: 1024px) 320px, 50vw",
	},
	{
		src: "/assets/images/clients/6.jpg",
		alt: "Macgee CEO with PIA partners",
		className: "aspect-[4/5]",
		sizes: "(min-width: 1024px) 320px, 50vw",
	},
];

const Gallery = () => {
	return (
		<section
			aria-labelledby="gallery-heading"
			className="bg-[#0e132a] py-20 sm:py-28"
		>
			<div className="content-wrapper">
				<div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
					<div>
						<h2
							id="gallery-heading"
							className="m-0 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
						>
							Our notable partners and happy clients
						</h2>
						<p className="m-0 mt-5 max-w-md text-base font-normal leading-7 text-[#b9c0d9]">
							A few moments with the partners and clients we work with, from
							handovers in the yard to meetings across the table.
						</p>
						<Link
							href="/gallery"
							className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:bg-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
						>
							Visit the gallery
							<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
					</div>

					<div className="grid grid-cols-2 gap-3 sm:gap-4">
						{PHOTOS.map((photo, index) => (
							<Reveal
								key={photo.src}
								delay={index * 110}
								className={photo.className.includes("col-span-2") ? "col-span-2" : undefined}
							>
							<SmartImage
								key={photo.src}
								src={photo.src}
								alt={photo.alt}
								fill
								tone="dark"
								sizes={photo.sizes}
								wrapperClassName={`${photo.className} w-full rounded-2xl`}
								className="object-cover hover:scale-[1.03]"
							/>
							</Reveal>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Gallery;
