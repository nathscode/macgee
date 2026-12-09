import { randomUUID } from "node:crypto";

/**
 * Generates a globally unique string id for a row.
 *
 * The previous Prisma schema used `cuid()`; the id columns are plain text, so
 * UUIDs are a drop-in replacement wherever Drizzle inserts without an explicit
 * id.
 */
export function createId(): string {
	return randomUUID();
}
