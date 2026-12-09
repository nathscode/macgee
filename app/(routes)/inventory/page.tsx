import PageWrapper from "@/components/layout/page-wrapper";
import Wrapper from "@/components/layout/wrapper";
import InventoryClient from "./InventoryClient";
import { InventorySkeleton } from "@/components/inventory";
import { Suspense } from "react";

const InventoryPage = async () => {
	return (
		<Wrapper>
			<PageWrapper page="Inventory" path="/inventory">
				{/* InventoryClient reads ?tab= and filters from the URL. */}
				<Suspense fallback={<InventorySkeleton />}>
					<InventoryClient />
				</Suspense>
			</PageWrapper>
		</Wrapper>
	);
};

export default InventoryPage;
