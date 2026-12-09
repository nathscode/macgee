/**
 * Shared enum values.
 *
 * These live outside the Drizzle schema on purpose so that client components
 * and middleware can import them without pulling any database code into the
 * browser / edge bundle.
 */

export const ROLE_TYPES = ["CLIENT", "MANAGER", "SALES", "ADMIN"] as const;
export type RoleType = (typeof ROLE_TYPES)[number];
export const RoleType = {
	CLIENT: "CLIENT",
	MANAGER: "MANAGER",
	SALES: "SALES",
	ADMIN: "ADMIN",
} as const satisfies Record<RoleType, RoleType>;

export const PRODUCT_TYPES = ["PART", "TRUCK"] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];
export const ProductType = {
	PART: "PART",
	TRUCK: "TRUCK",
} as const satisfies Record<ProductType, ProductType>;

export const STATUS_TYPES = [
	"PENDING",
	"PROCESSING",
	"DENIED",
	"COMPLETED",
] as const;
export type StatusType = (typeof STATUS_TYPES)[number];
export const StatusType = {
	PENDING: "PENDING",
	PROCESSING: "PROCESSING",
	DENIED: "DENIED",
	COMPLETED: "COMPLETED",
} as const satisfies Record<StatusType, StatusType>;

export const INVENTORY_LOG_TYPES = [
	"PURCHASE",
	"SALE",
	"ADJUSTMENT",
] as const;
export type InventoryLogType = (typeof INVENTORY_LOG_TYPES)[number];
export const InventoryLogType = {
	PURCHASE: "PURCHASE",
	SALE: "SALE",
	ADJUSTMENT: "ADJUSTMENT",
} as const satisfies Record<InventoryLogType, InventoryLogType>;

export const PAYMENT_METHODS = [
	"PROCESSOR",
	"TRANSFER",
	"POS",
	"CASH",
] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export const PaymentMethod = {
	PROCESSOR: "PROCESSOR",
	TRANSFER: "TRANSFER",
	POS: "POS",
	CASH: "CASH",
} as const satisfies Record<PaymentMethod, PaymentMethod>;

export const PAYMENT_STATUSES = [
	"PENDING",
	"PAID",
	"PARTIALLY_PAID",
	"REFUNDED",
	"FAILED",
	"SUCCESS",
] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];
export const PaymentStatus = {
	PENDING: "PENDING",
	PAID: "PAID",
	PARTIALLY_PAID: "PARTIALLY_PAID",
	REFUNDED: "REFUNDED",
	FAILED: "FAILED",
	SUCCESS: "SUCCESS",
} as const satisfies Record<PaymentStatus, PaymentStatus>;

export const ORDER_STATUSES = [
	"PENDING",
	"COMPLETED",
	"CANCELLED",
	"REFUNDED",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];
export const OrderStatus = {
	PENDING: "PENDING",
	COMPLETED: "COMPLETED",
	CANCELLED: "CANCELLED",
	REFUNDED: "REFUNDED",
} as const satisfies Record<OrderStatus, OrderStatus>;
