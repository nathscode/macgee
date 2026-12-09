import type * as schema from "@/db/schema";
import type { InferSelectModel } from "drizzle-orm";
import type { ISODateString } from "next-auth";

/* -------------------------------------------------------------------------- */
/*                        Database row types (Drizzle)                        */
/* -------------------------------------------------------------------------- */

export type Account = InferSelectModel<typeof schema.accounts>;
export type Customer = InferSelectModel<typeof schema.customers>;
export type InventoryLog = InferSelectModel<typeof schema.inventoryLogs>;
export type Media = InferSelectModel<typeof schema.medias>;
export type Order = InferSelectModel<typeof schema.orders>;
export type OrderItem = InferSelectModel<typeof schema.orderItems>;
export type Payment = InferSelectModel<typeof schema.payments>;
export type Product = InferSelectModel<typeof schema.products>;
export type Quote = InferSelectModel<typeof schema.quotes>;
export type Session = InferSelectModel<typeof schema.sessions>;
export type User = InferSelectModel<typeof schema.users>;

/* -------------------------------------------------------------------------- */
/*                             App specific types                             */
/* -------------------------------------------------------------------------- */

export type CustomUser = {
	id?: string;
	name?: string | null;
	username?: string | null;
	email?: string | null;
	phone?: string | null;
	role?: string | null;
	avatar?: string | null;
};

export type MediaExtras = Media;

export type SafeMedias = Omit<Media, "createdAt"> & {
	createdAt: string;
};
export type SafeCustomer = Omit<Customer, "createdAt"> & {
	createdAt: string;
};
export type CustomSession = {
	user?: CustomUser;
	expires: ISODateString;
};

export type OrderItemType = {
	quantity: number;
	price: number;
	name: string;
	note?: string;
	productId: string;
};

type EnhancedOmit<TRecordOrUnion, KeyUnion> =
	string extends keyof TRecordOrUnion
		? TRecordOrUnion
		: TRecordOrUnion extends any
			? Pick<TRecordOrUnion, Exclude<keyof TRecordOrUnion, KeyUnion>>
			: never;

export function exclude<User, Key extends keyof User>(
	user: User,
	keys: Key[]
): EnhancedOmit<User, Key> {
	return Object.fromEntries(
		Object.entries(user as { [k: string]: unknown }).filter(
			([key]) => !keys.includes(key as Key)
		)
	) as EnhancedOmit<User, Key>;
}

export interface ColumnProduct {
	id: string;
	name: string;
	category: string;
}

export type SafeProduct = Omit<Product, "createdAt" | "updatedAt"> & {
	createdAt: string;
	updatedAt: string;
};
export type SafeOrder = Omit<Order, "createdAt" | "updatedAt"> & {
	createdAt: string;
	updatedAt: string;
};
export type SafeInventory = Omit<InventoryLog, "createdAt"> & {
	createdAt: string;
};
export type SafeQuote = Omit<Quote, "createdAt"> & {
	createdAt: string;
};

export type InventoryLogWithExtras = SafeInventory & {
	user?: User | null;
	createdBy?: User | null;
	product: Product | null;
};
export type OrderWithExtras = SafeOrder & {
	user?: User | null;
	createdBy?: User | null;
	orderItem?: OrderItem[];
	orderItems: OrderItem[];
	customer: Customer | null;
};

export type ProductWithExtras = SafeProduct & {
	user: User | null;
	medias: Media[];
};
export type QuoteWithExtras = SafeQuote & {
	product: SafeProduct | null;
};

export type ProductWithOutUser = SafeProduct & {
	medias: Media[];
};
export type CartProduct = SafeProduct & {
	medias: Media[];
};

export interface ApiResponse {
	success: boolean;
	payload?: any;
	error?: {
		message: string;
		code?: string;
	};
}

export interface ActionResponse<T = any> {
	message?: string;
	status: "success" | "error";
	data?: T;
}
