"use server";
import { db } from "@/config/db.config";
import { quotes } from "@/db/schema";
import { getLogger } from "@/lib/backend/logger";
import { QuoteWithExtras } from "@/types";
import { desc } from "drizzle-orm";
const logger = getLogger();

export async function getAllQuotes(): Promise<QuoteWithExtras[] | null> {

	try {
		const quoteList = await db.query.quotes.findMany({
			orderBy: [desc(quotes.createdAt)],
			with: {
				product: true,
			},
		});

		if (!quoteList) return [];
		const plainQuotes = JSON.parse(JSON.stringify(quoteList));
		return plainQuotes;
	} catch (error) {
		logger.error("Database Error:", error);
		throw new Error("Failed to fetch quotez");
	}
}
