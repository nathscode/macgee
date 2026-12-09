import { getHomeProducts } from "@/lib/data/products";
import Inventory from "./inventory";

/** Server half of the home inventory: reads the cached six-and-six list. */
export default async function InventorySection() {
	const products = await getHomeProducts();
	return <Inventory products={products} />;
}
