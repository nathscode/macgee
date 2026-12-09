import ProductDetail, {
	productMetadata,
	productStaticParams,
} from "../../product/_components/ProductDetail";
import type { Metadata } from "next";

type Params = { slug: string };

export const generateStaticParams = productStaticParams;

export async function generateMetadata({
	params,
}: {
	params: Promise<Params>;
}): Promise<Metadata> {
	const { slug } = await params;
	return productMetadata(slug, "/inventory");
}

// Server-rendered from the cached product read (see lib/data/products.ts):
// the product and its first photo arrive with the HTML.
export default async function Page({ params }: { params: Promise<Params> }) {
	const { slug } = await params;
	return <ProductDetail slug={slug} />;
}
