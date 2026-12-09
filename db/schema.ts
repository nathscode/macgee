import { relations, sql } from "drizzle-orm";
import {
	boolean,
	index,
	integer,
	jsonb,
	numeric,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uniqueIndex,
	varchar,
} from "drizzle-orm/pg-core";

import {
	INVENTORY_LOG_TYPES,
	ORDER_STATUSES,
	PAYMENT_METHODS,
	PAYMENT_STATUSES,
	PRODUCT_TYPES,
	ROLE_TYPES,
	STATUS_TYPES,
} from "./enums";
import { createId } from "./id";

/* -------------------------------------------------------------------------- */
/*                                   Enums                                    */
/* -------------------------------------------------------------------------- */

export const roleTypeEnum = pgEnum("RoleType", ROLE_TYPES);
export const productTypeEnum = pgEnum("ProductType", PRODUCT_TYPES);
export const statusTypeEnum = pgEnum("StatusType", STATUS_TYPES);
export const inventoryLogTypeEnum = pgEnum(
	"InventoryLogType",
	INVENTORY_LOG_TYPES,
);
export const paymentMethodEnum = pgEnum("PaymentMethod", PAYMENT_METHODS);
export const paymentStatusEnum = pgEnum("PaymentStatus", PAYMENT_STATUSES);
export const orderStatusEnum = pgEnum("OrderStatus", ORDER_STATUSES);

/* -------------------------------------------------------------------------- */
/*                                   Tables                                   */
/* -------------------------------------------------------------------------- */

export const users = pgTable(
	"users",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		name: varchar("name", { length: 255 }),
		username: varchar("username", { length: 255 }),
		email: varchar("email", { length: 255 }),
		phone: text("phone"),
		password: text("password"),
		verified: boolean("verified").default(false),
		verificationCode: varchar("verificationCode", { length: 6 }),
		emailVerified: timestamp("emailVerified", { precision: 3 }),
		avatar: text("avatar"),
		role: roleTypeEnum("role").default("CLIENT"),
		createdAt: timestamp("createdAt", { precision: 3 })
			.notNull()
			.default(sql`CURRENT_TIMESTAMP`),
		updatedAt: timestamp("updatedAt", { precision: 3 })
			.notNull()
			.$onUpdate(() => new Date()),
		passwordResetToken: text("passwordResetToken"),
		passwordResetAt: timestamp("passwordResetAt", { precision: 3 }),
	},
	(table) => [
		uniqueIndex("users_email_key").on(table.email),
		uniqueIndex("users_username_key").on(table.username),
		uniqueIndex("users_verificationCode_key").on(table.verificationCode),
		uniqueIndex("users_id_key").on(table.id),
		uniqueIndex("users_email_username_verificationCode_passwordResetToken_key").on(
			table.email,
			table.username,
			table.verificationCode,
			table.passwordResetToken,
		),
		index("users_email_username_verificationCode_passwordResetToken_idx").on(
			table.email,
			table.username,
			table.verificationCode,
			table.passwordResetToken,
		),
	],
);

export const accounts = pgTable(
	"accounts",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		userId: text("user_id")
			.notNull()
			.references(() => users.id, {
				onDelete: "cascade",
				onUpdate: "cascade",
			}),
		type: text("type"),
		provider: text("provider").notNull(),
		providerAccountId: text("provider_account_id").notNull(),
		token_type: text("token_type"),
		refresh_token: text("refresh_token"),
		access_token: text("access_token"),
		expires_at: integer("expires_at"),
		scope: text("scope"),
		id_token: text("id_token"),
		createdAt: timestamp("createdAt", { precision: 3 })
			.notNull()
			.default(sql`CURRENT_TIMESTAMP`),
		updatedAt: timestamp("updatedAt", { precision: 3 })
			.notNull()
			.$onUpdate(() => new Date()),
	},
	(table) => [
		uniqueIndex("accounts_provider_provider_account_id_key").on(
			table.provider,
			table.providerAccountId,
		),
	],
);

export const sessions = pgTable(
	"sessions",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		userId: text("user_id").references(() => users.id, {
			onDelete: "cascade",
			onUpdate: "cascade",
		}),
		sessionToken: text("session_token").notNull(),
		accessToken: text("access_token"),
		expires: timestamp("expires", { precision: 3 }).notNull(),
		createdAt: timestamp("createdAt", { precision: 3 })
			.notNull()
			.default(sql`CURRENT_TIMESTAMP`),
		updatedAt: timestamp("updatedAt", { precision: 3 })
			.notNull()
			.$onUpdate(() => new Date()),
	},
	(table) => [uniqueIndex("sessions_session_token_key").on(table.sessionToken)],
);

export const passwordResets = pgTable("PasswordResets", {
	id: text("id")
		.primaryKey()
		.$defaultFn(() => createId()),
	email: varchar("email", { length: 255 }),
	code: varchar("code", { length: 255 }),
	expiredAt: timestamp("expiredAt", { precision: 3 }),
	createdAt: timestamp("createdAt", { precision: 3 }).notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("PasswordResets_id_key").on(table.id)]);

export const products = pgTable(
	"products",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		userId: text("userId")
			.notNull()
			.references(() => users.id, {
				onDelete: "restrict",
				onUpdate: "cascade",
			}),
		sku: text("sku").notNull(),
		title: varchar("title", { length: 255 }).notNull(),
		slug: varchar("slug", { length: 255 }).notNull(),
		description: text("description"),
		category: varchar("category", { length: 255 }),
		productType: productTypeEnum("productType").notNull().default("TRUCK"),

		// Pricing
		price: numeric("price", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),
		discountPrice: numeric("discountPrice", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),

		// Inventory
		currentStock: integer("currentStock").notNull().default(0),
		minimumStock: integer("minimumStock").notNull().default(0),

		// Equipment specific fields
		manufacturer: varchar("manufacturer", { length: 255 }),
		model: varchar("model", { length: 255 }),
		engineNumber: varchar("engineNumber", { length: 255 }),
		year: varchar("year", { length: 4 }),
		condition: varchar("condition", { length: 100 }),
		hours: integer("hours"),
		isBucket: boolean("isBucket").notNull().default(false),
		isExterior: boolean("isExterior").notNull().default(false),
		isRops: boolean("isRops").notNull().default(false),
		specifications: jsonb("specifications"),

		// Status
		isActive: boolean("isActive").notNull().default(true),
		isFeatured: boolean("isFeatured").notNull().default(false),

		createdAt: timestamp("createdAt", { precision: 3 })
			.notNull()
			.default(sql`CURRENT_TIMESTAMP`),
		updatedAt: timestamp("updatedAt", { precision: 3 })
			.notNull()
			.$onUpdate(() => new Date()),
	},
	(table) => [
		uniqueIndex("products_sku_key").on(table.sku),
		uniqueIndex("products_slug_key").on(table.slug),
	],
);

export const medias = pgTable(
	"medias",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		url: varchar("url", { length: 5000 }),
		productId: text("productId")
			.notNull()
			.references(() => products.id, {
				onDelete: "cascade",
				onUpdate: "cascade",
			}),
		createdAt: timestamp("createdAt", { precision: 3 })
			.notNull()
			.default(sql`CURRENT_TIMESTAMP`),
	},
	(table) => [
		uniqueIndex("medias_productId_id_key").on(table.productId, table.id),
	],
);

export const customers = pgTable("customers", {
	id: text("id")
		.primaryKey()
		.$defaultFn(() => createId()),
	code: text("code").notNull(),
	name: text("name").notNull(),
	email: text("email"),
	phone: text("phone"),
	address: text("address"),

	// Business fields
	taxId: text("taxId"),
	businessName: text("businessName"),

	createdAt: timestamp("createdAt", { precision: 3 }).notNull().default(sql`CURRENT_TIMESTAMP`),
	updatedAt: timestamp("updatedAt", { precision: 3 })
		.notNull()
		.$onUpdate(() => new Date()),
}, (table) => [
	uniqueIndex("customers_code_key").on(table.code),
	uniqueIndex("customers_email_key").on(table.email),
]);

export const orders = pgTable(
	"orders",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		orderNumber: text("orderNumber").notNull(),
		date: timestamp("date", { precision: 3 }).notNull().default(sql`CURRENT_TIMESTAMP`),

		// Amounts
		subtotal: numeric("subtotal", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),
		taxAmount: numeric("taxAmount", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),
		discountAmount: numeric("discountAmount", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),
		totalAmount: numeric("totalAmount", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),

		// Status
		status: orderStatusEnum("status").notNull().default("PENDING"),
		paymentStatus: paymentStatusEnum("paymentStatus")
			.notNull()
			.default("PENDING"),

		// Relations
		customerId: text("customerId").references(() => customers.id, {
			onDelete: "set null",
			onUpdate: "cascade",
		}),
		notes: text("notes"),
		userId: text("userId")
			.notNull()
			.references(() => users.id, {
				onDelete: "restrict",
				onUpdate: "cascade",
			}),

		createdAt: timestamp("createdAt", { precision: 3 })
			.notNull()
			.default(sql`CURRENT_TIMESTAMP`),
		updatedAt: timestamp("updatedAt", { precision: 3 })
			.notNull()
			.$onUpdate(() => new Date()),
	},
	(table) => [
		index("orders_customerId_date_idx").on(table.customerId, table.date),
		uniqueIndex("orders_orderNumber_key").on(table.orderNumber),
	],
);

export const orderItems = pgTable(
	"order_items",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => createId()),
		orderId: text("orderId")
			.notNull()
			.references(() => orders.id, {
				onDelete: "cascade",
				onUpdate: "cascade",
			}),
		productId: text("productId")
			.notNull()
			.references(() => products.id, {
				onDelete: "no action",
				onUpdate: "cascade",
			}),
		quantity: integer("quantity").notNull(),
		unitPrice: numeric("unitPrice", { precision: 20, scale: 2 }).notNull(),
		discount: numeric("discount", { precision: 20, scale: 2 })
			.notNull()
			.default("0.00"),
		totalPrice: numeric("totalPrice", { precision: 20, scale: 2 }).notNull(),
	},
	(table) => [
		uniqueIndex("order_items_orderId_productId_key").on(
			table.orderId,
			table.productId,
		),
	],
);

export const payments = pgTable("payments", {
	id: text("id")
		.primaryKey()
		.$defaultFn(() => createId()),
	orderId: text("orderId")
		.notNull()
		.references(() => orders.id, {
			onDelete: "cascade",
			onUpdate: "cascade",
		}),
	amount: numeric("amount", { precision: 20, scale: 2 }).notNull(),
	method: paymentMethodEnum("method").notNull(),
	status: paymentStatusEnum("status").notNull().default("PENDING"),
	reference: text("reference"),
	notes: text("notes"),

	createdAt: timestamp("createdAt", { precision: 3 }).notNull().default(sql`CURRENT_TIMESTAMP`),
	updatedAt: timestamp("updatedAt", { precision: 3 })
		.notNull()
		.$onUpdate(() => new Date()),
});

export const quotes = pgTable("Quote", {
	id: text("id")
		.primaryKey()
		.$defaultFn(() => createId()),
	productId: text("productId")
		.notNull()
		.references(() => products.id, {
			onDelete: "restrict",
			onUpdate: "cascade",
		}),
	referenceCode: varchar("referenceCode", { length: 8 }).notNull(),
	name: text("name").notNull(),
	email: text("email").notNull(),
	message: text("message"),
	status: statusTypeEnum("status").notNull().default("PENDING"),
	createdAt: timestamp("createdAt", { precision: 3 }).notNull().default(sql`CURRENT_TIMESTAMP`),
	updatedAt: timestamp("updatedAt", { precision: 3 })
		.notNull()
		.$onUpdate(() => new Date()),
});

export const inventoryLogs = pgTable("inventory_logs", {
	id: text("id")
		.primaryKey()
		.$defaultFn(() => createId()),
	productId: text("productId")
		.notNull()
		.references(() => products.id, {
			onDelete: "restrict",
			onUpdate: "cascade",
		}),
	quantity: integer("quantity").notNull(),
	type: inventoryLogTypeEnum("type").notNull().default("PURCHASE"),
	reference: text("reference"),
	notes: text("notes"),
	userId: text("userId")
		.notNull()
		.references(() => users.id, {
			onDelete: "restrict",
			onUpdate: "cascade",
		}),
	createdAt: timestamp("createdAt", { precision: 3 }).notNull().default(sql`CURRENT_TIMESTAMP`),
});

/* -------------------------------------------------------------------------- */
/*                                 Relations                                  */
/* -------------------------------------------------------------------------- */

export const usersRelations = relations(users, ({ many }) => ({
	products: many(products),
	orders: many(orders, { relationName: "orderCreator" }),
	inventoryLogs: many(inventoryLogs, { relationName: "inventoryCreator" }),
	accounts: many(accounts),
	sessions: many(sessions),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
	user: one(users, {
		fields: [accounts.userId],
		references: [users.id],
	}),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
	user: one(users, {
		fields: [sessions.userId],
		references: [users.id],
	}),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
	user: one(users, {
		fields: [products.userId],
		references: [users.id],
	}),
	medias: many(medias),
	orderItems: many(orderItems),
	inventoryLogs: many(inventoryLogs),
	quotes: many(quotes),
}));

export const mediasRelations = relations(medias, ({ one }) => ({
	product: one(products, {
		fields: [medias.productId],
		references: [products.id],
	}),
}));

export const customersRelations = relations(customers, ({ many }) => ({
	orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
	customer: one(customers, {
		fields: [orders.customerId],
		references: [customers.id],
	}),
	createdBy: one(users, {
		fields: [orders.userId],
		references: [users.id],
		relationName: "orderCreator",
	}),
	orderItems: many(orderItems),
	payments: many(payments),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
	order: one(orders, {
		fields: [orderItems.orderId],
		references: [orders.id],
	}),
	product: one(products, {
		fields: [orderItems.productId],
		references: [products.id],
	}),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
	order: one(orders, {
		fields: [payments.orderId],
		references: [orders.id],
	}),
}));

export const quotesRelations = relations(quotes, ({ one }) => ({
	product: one(products, {
		fields: [quotes.productId],
		references: [products.id],
	}),
}));

export const inventoryLogsRelations = relations(inventoryLogs, ({ one }) => ({
	product: one(products, {
		fields: [inventoryLogs.productId],
		references: [products.id],
	}),
	createdBy: one(users, {
		fields: [inventoryLogs.userId],
		references: [users.id],
		relationName: "inventoryCreator",
	}),
}));
