import Accordion from "@/components/accordion";
import Banner from "@/components/banner";
import Gallery from "@/components/gallery";
import SmoothScroll from "@/components/motion/smooth-scroll";
import { InventorySkeleton } from "@/components/inventory";
import InventorySection from "@/components/inventory-section";
import { Suspense } from "react";
import Wrapper from "@/components/layout/wrapper";
import Partners from "@/components/partners";
import Services from "@/components/services";
import Testimonial from "@/components/testimonial";
import Works from "@/components/works";

function Home() {
	return (
		<Wrapper>
			<SmoothScroll />
			<Banner />
			<Partners />
			<Works />
			<Suspense fallback={<InventorySkeleton />}>
				<InventorySection />
			</Suspense>
			<Services />
			<Testimonial />
			<Accordion />
			<Gallery />
		</Wrapper>
	);
}

export default Home;
