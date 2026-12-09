import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { db } from "@/config/db.config";
import { users } from "@/db/schema";
import { CustomSession } from "@/types";
import { eq } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { cache } from "react";

export async function getSession() {
	return await getServerSession(authOptions);
}

/**
 * Session user row. Wrapped in React cache() so layouts, pages and helpers
 * like checkIsAdmin() share one session decode and one DB lookup per request.
 */
const getCurrentUser = cache(async function getCurrentUser() {
	try {
		const session: CustomSession | null = await getSession();

		if (!session?.user?.email) {
			return null;
		}

		const currentUser = await db.query.users.findFirst({
			where: eq(users.email, session.user.email as string),
		});

		if (!currentUser) {
			return null;
		}

		return currentUser;
	} catch (error: any) {
		return null;
	}
});

export default getCurrentUser;
