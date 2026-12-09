"use server";
import { db } from "@/config/db.config";
import { orders } from "@/db/schema";
import { getLogger } from "@/lib/backend/logger";
import { OrderWithExtras } from "@/types";
import { desc } from "drizzle-orm";
const logger = getLogger();

export async function getAllOrders(): Promise<OrderWithExtras[] | null> {

	try {
		const orderList = await db.query.orders.findMany({
			orderBy: [desc(orders.createdAt)],
			with: {
				orderItems: true,
				customer: true,
			},
		});

		if (!orderList) return [];
		const plainOrders = JSON.parse(JSON.stringify(orderList));
		return plainOrders;
	} catch (error) {
		logger.error("Database Error:", error);
		throw new Error("Failed to fetch orders");
	}
}
