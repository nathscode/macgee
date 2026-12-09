import "dotenv/config";
import bcrypt from "bcryptjs";
import { db, disconnect } from "@/config/db.config";
import { users } from "@/db/schema";

async function main() {
	const password = "Global121#";
	const salt = bcrypt.genSaltSync(10);
	const hashedPassword = bcrypt.hashSync(password, salt);

	try {
		const [user] = await db
			.insert(users)
			.values({
				email: "macgeeequipments@gmail.com",
				password: hashedPassword,
				name: "macgeee",
				username: "macgeee",
				verified: true,
				role: "ADMIN",
			})
			.returning();

		if (user) {
			console.log(`Seeded data successfully`);
		}
	} catch (error) {
		console.error(`Error seeding data`, error);
	}
}

main()
	.catch((e) => console.error(e))
	.finally(async () => await disconnect());
