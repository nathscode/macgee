"use server";
import { db } from "@/config/db.config";
import { inventoryLogs } from "@/db/schema";
import { getLogger } from "@/lib/backend/logger";
import { InventoryLogWithExtras } from "@/types";
import { desc } from "drizzle-orm";
const logger = getLogger();

export async function getAllInventories(): Promise<
	InventoryLogWithExtras[] | null
> {

	try {
		const inventoryList = await db.query.inventoryLogs.findMany({
			orderBy: [desc(inventoryLogs.createdAt)],
			with: {
				product: true,
			},
		});

		if (!inventoryList) return [];
		const plainInventories = JSON.parse(JSON.stringify(inventoryList));
		return plainInventories;
	} catch (error) {
		logger.error("Database Error:", error);
		throw new Error("Failed to fetch orders");
	}
}
