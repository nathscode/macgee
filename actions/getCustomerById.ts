"use server";
import { db } from "@/config/db.config";
import { customers } from "@/db/schema";
import { SafeCustomer } from "@/types";
import { eq } from "drizzle-orm";

export default async function getCustomerById(
	id: string
): Promise<SafeCustomer | null> {
	if (!id) {
		return null;
	}
	try {
		const customer = await db.query.customers.findFirst({
			where: eq(customers.id, id),
		});

		if (!customer) {
			return null;
		}

		const plainCustomer = JSON.parse(JSON.stringify(customer));
		return plainCustomer;
	} catch (error) {
		console.log("Error in fetching customer id", error);
		return null;
	}
}
