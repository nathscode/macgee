"use server";
import { db } from "@/config/db.config";
import { customers } from "@/db/schema";
import { SafeCustomer } from "@/types";
import { desc } from "drizzle-orm";

export const getAllCustomers = async (): Promise<SafeCustomer[] | null> => {

	try {
		const customerList = await db.query.customers.findMany({
			orderBy: [desc(customers.createdAt)],
		});

		if (!customerList) return [];
		const plainCustomers = JSON.parse(JSON.stringify(customerList));
		return plainCustomers;
	} catch (error) {
		console.log("[GET_CUSTOMERS]", error);
		return [];
	}
};
