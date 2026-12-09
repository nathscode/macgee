import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/** Title band at the top of inner pages (about, contact, gallery, inventory). */
const Pager = ({
	page,
	path,
	description,
}: {
	page: string;
	path: string;
	description?: string;
}) => {
	return (
		<section className="relative isolate overflow-hidden bg-[#0e132a]">
			<div className="absolute inset-0 -z-10">
				<Image
					src="/assets/images/optimized/cover-top.webp"
					alt=""
					fill
					priority
					quality={60}
					sizes="100vw"
					className="object-cover opacity-40"
				/>
				<div className="absolute inset-0 bg-gradient-to-r from-[#0e132a] via-[#0e132a]/80 to-[#0e132a]/30" />
			</div>
			<div className="content-wrapper py-16 sm:py-24">
				<h1 className="hero-rise m-0 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl">
					{page}
				</h1>
				{description ? (
					<p
						className="hero-rise m-0 mt-4 max-w-xl text-base font-normal leading-7 text-[#c9cfe3] sm:text-lg"
						style={{ ["--hero-delay" as string]: "100ms" }}
					>
						{description}
					</p>
				) : null}
				<nav aria-label="Breadcrumb" className="mt-8">
					<ol className="m-0 flex list-none items-center gap-2 p-0 text-sm text-[#b9c0d9]">
						<li>
							<Link href="/" className="transition-colors hover:text-white">
								Home
							</Link>
						</li>
						<li aria-hidden>
							<ChevronRight className="h-3.5 w-3.5" />
						</li>
						<li>
							<Link href={path} aria-current="page" className="font-semibold text-white">
								{page}
							</Link>
						</li>
					</ol>
				</nav>
			</div>
		</section>
	);
};

export default Pager;
