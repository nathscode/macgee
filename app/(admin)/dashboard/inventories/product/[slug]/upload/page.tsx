import getCurrentUser from "@/actions/getCurrentUser";
import { RoleType } from "@/db/enums";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import ProductUploadForm from "@/components/forms/product-upload-form";
import fetchProductBySlug from "@/actions/fetchProductBySlug";

interface ProductUploadPageProps {
	params: Promise<{
		slug: string;
	}>;
}

export const metadata: Metadata = {
	title: "Upload Image Product",
};

const ProductUploadPage = async ({ params }: ProductUploadPageProps) => {
	const session = await getCurrentUser();

	const { slug: rawSlug } = await params;
	let slug = decodeURIComponent(rawSlug);
	const product = await fetchProductBySlug(slug);

	if (!session) {
		return redirect("/login");
	}

	if (!rawSlug) {
		return redirect("/");
	}

	const isAdmin = session?.role === RoleType.ADMIN;
	const isAgent = session?.role === RoleType.MANAGER;
	const canListProduct = isAdmin || isAgent;

	if (product && canListProduct) {
		return <ProductUploadForm product={product} slug={slug} />;
	}

	return redirect("/");
};

export default ProductUploadPage;
