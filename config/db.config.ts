import { getLogger } from "@/lib/backend/logger";
import * as schema from "@/db/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const logger = getLogger();

const globalForDb = globalThis as unknown as {
	pool: Pool | undefined;
};

/**
 * Reuse the connection pool across hot reloads in development so we do not
 * exhaust the database connection limit.
 */
export const pool =
	globalForDb.pool ??
	new Pool({
		connectionString: process.env.DATABASE_URL,
		// Keep each process small: `next build` runs many prerender workers and
		// serverless hosts run many instances, all sharing one Postgres
		// connection limit. Override with DB_POOL_MAX on a long-lived server.
		max:
			Number(process.env.DB_POOL_MAX) ||
			(process.env.NEXT_PHASE === "phase-production-build" ? 2 : 5),
		idleTimeoutMillis: 10_000,
		connectionTimeoutMillis: 15_000,
	});

if (process.env.NODE_ENV !== "production") {
	globalForDb.pool = pool;
}

export const db = drizzle(pool, { schema });

export async function disconnect() {
	try {
		await pool.end();
		logger.info("🛑 Drizzle disconnected");
	} catch (err) {
		logger.error({ err }, "❌ Drizzle disconnection error");
	}
}
