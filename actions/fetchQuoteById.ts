"use server";
import { db } from "@/config/db.config";
import { quotes } from "@/db/schema";
import { QuoteWithExtras } from "@/types";
import { eq } from "drizzle-orm";

export default async function fetchQuoteById(
	id: string
): Promise<QuoteWithExtras | null> {
	if (!id) {
		return null;
	}
	try {
		const quote = await db.query.quotes.findFirst({
			where: eq(quotes.id, id),
			with: {
				product: true,
			},
		});

		if (!quote) {
			return null;
		}

		const plainQuote = JSON.parse(JSON.stringify(quote));
		return plainQuote;
	} catch (error) {
		console.log("Error in fetching quote", error);
		return null;
	}
}
