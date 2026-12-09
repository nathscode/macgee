import getCurrentUser from "@/actions/getCurrentUser";
import { db } from "@/config/db.config";
import {
	customers,
	inventoryLogs,
	orderItems,
	orders,
	payments,
	products,
	users,
} from "@/db/schema";
import {
	InventoryLogType,
	OrderStatus,
	PaymentMethod,
	PaymentStatus,
	ProductType,
} from "@/db/enums";
import { CartItem } from "@/hooks/use-cart";
import { getLogger } from "@/lib/backend/logger";
import {
	generateRandomNumbers,
	handlerNativeResponse,
} from "@/lib/backend/utils";
import { generateRandomString } from "@/lib/utils";
import { OrderItemType } from "@/types";
import { eq, inArray, sql } from "drizzle-orm";
import { invalidateProducts } from "@/lib/data/products";
import { NextRequest } from "next/server";

const logger = getLogger();

// Set safe numeric limits based on the numeric(20, 2) columns
const MAX_DECIMAL_VALUE = 999999999999999999.99;
const MIN_DECIMAL_VALUE = -999999999999999999.99;

async function generateUniqueOrderNumberCode(): Promise<string> {
	let orderNumber: string;
	let attempts = 0;
	const maxAttempts = 5;

	do {
		orderNumber = generateRandomNumbers(12);
		attempts++;
		if (attempts >= maxAttempts) {
			throw new Error("Failed to generate unique order number");
		}
	} while (
		await db.query.orders.findFirst({
			where: eq(orders.orderNumber, orderNumber),
			columns: { id: true },
		})
	);

	return orderNumber;
}

function validateNumericValue(value: number, fieldName: string): number {
	const numValue = Number(value);
	if (isNaN(numValue)) {
		throw new Error(`Invalid numeric value for ${fieldName}`);
	}
	if (numValue > MAX_DECIMAL_VALUE || numValue < MIN_DECIMAL_VALUE) {
		throw new Error(`${fieldName} value ${numValue} exceeds allowed limits`);
	}
	return numValue;
}

export async function POST(req: NextRequest) {
	try {
		// Parse and validate input data
		const formData = await req.formData();
		const shipping = formData.get("shippingFee") as string;
		const customerId = formData.get("customerId") as string;
		const total = formData.get("total") as string;
		const payable = formData.get("payable") as string;
		const cartItemString = formData.get("carts") as string;

		// Validate required fields
		if (!customerId || !total || !payable || !cartItemString) {
			return handlerNativeResponse(
				{ status: 400, errors: { message: "Missing required fields" } },
				400
			);
		}

		// Parse and validate cart items
		let cartItems: CartItem[];
		try {
			cartItems = JSON.parse(cartItemString);
			if (!Array.isArray(cartItems)) {
				throw new Error("Invalid cart items format");
			}
		} catch (error) {
			return handlerNativeResponse(
				{ status: 400, errors: { message: "Invalid cart items format" } },
				400
			);
		}

		// Validate numeric values
		const subtotal = validateNumericValue(Number(total), "total");
		const totalAmount = validateNumericValue(Number(payable), "payable");
		const shippingFee = shipping
			? validateNumericValue(Number(shipping), "shippingFee")
			: 0;

		// Validate user session and permissions
		const session = await getCurrentUser();
		if (!session) {
			return handlerNativeResponse(
				{ status: 401, errors: { message: "Unauthorized user" } },
				401
			);
		}

		// Check user authorization
		// getCurrentUser() already returns the users row; no second lookup.
		const user = session;
		const customer = await db.query.customers.findFirst({
			where: eq(customers.id, customerId),
		});

		if (!user || (user.role !== "ADMIN" && user.role !== "MANAGER")) {
			return handlerNativeResponse(
				{ status: 403, errors: { message: "Not authorized" } },
				403
			);
		}

		if (!customer) {
			return handlerNativeResponse(
				{ status: 404, errors: { message: "Customer not found" } },
				404
			);
		}

		// Prepare order items with validation
		const allCartItems: OrderItemType[] = cartItems.map((orderItem) => {
			const price =
				orderItem.item.productType === ProductType.PART
					? validateNumericValue(Number(orderItem.item.price), "product price")
					: validateNumericValue(orderItem.productPrice || 0, "product price");

			return {
				quantity: orderItem.quantity,
				price,
				name: String(orderItem.item.title),
				productId: orderItem.item.id,
			};
		});

		// Generate order details
		const referenceCode = generateRandomString(10);
		const orderNumber = await generateUniqueOrderNumberCode();

		// Create the order in a transaction
		const result = await db.transaction(async (tx) => {
			// Create the order
			const [newOrder] = await tx
				.insert(orders)
				.values({
					orderNumber,
					status: OrderStatus.COMPLETED,
					subtotal: subtotal.toFixed(2),
					totalAmount: totalAmount.toFixed(2),
					customerId: customer.id,
					userId: session.id!,
				})
				.returning();

			if (!newOrder) {
				throw new Error("Failed to create order");
			}

			const createdOrderItems = await tx
				.insert(orderItems)
				.values(
					allCartItems.map((orderItem) => ({
						orderId: newOrder.id,
						productId: orderItem.productId,
						unitPrice: orderItem.price.toFixed(2),
						quantity: orderItem.quantity,
						discount: "0.00", // Set default discount to avoid null
						totalPrice: (orderItem.price * orderItem.quantity).toFixed(2),
					})),
				)
				.returning();

			await tx.insert(payments).values({
				orderId: newOrder.id,
				reference: referenceCode,
				status: PaymentStatus.PENDING,
				amount: totalAmount.toFixed(2),
				method: PaymentMethod.TRANSFER,
			});

			// Inventory: one batched insert for the logs and one UPDATE for all
			// stock changes, instead of two queries per cart item (N+1).
			await tx.insert(inventoryLogs).values(
				allCartItems.map((orderItem) => ({
					productId: orderItem.productId,
					quantity: -orderItem.quantity,
					type: InventoryLogType.PURCHASE,
					reference: newOrder.orderNumber,
					userId: user.id,
				}))
			);

			const soldByProduct = new Map<string, number>();
			for (const item of allCartItems) {
				soldByProduct.set(
					item.productId,
					(soldByProduct.get(item.productId) ?? 0) + item.quantity
				);
			}
			const soldIds = [...soldByProduct.keys()];
			const soldCase = sql.join(
				soldIds.map(
					(id) => sql`when ${products.id} = ${id} then ${soldByProduct.get(id)!}::integer`
				),
				sql` `
			);
			await tx
				.update(products)
				.set({
					currentStock: sql`${products.currentStock} - (case ${soldCase} else 0 end)`,
				})
				.where(inArray(products.id, soldIds));

			return { ...newOrder, orderItems: createdOrderItems };
		});

		// Stock counts changed, so cached catalogue pages must refresh.
		invalidateProducts();
		return handlerNativeResponse(result, 200);
	} catch (error: any) {
		logger.error("ORDER CREATION ERROR", error);
		console.log(error);
		const errorMessage = error.message.includes("exceeds allowed limits")
			? "One or more values exceed maximum allowed limits"
			: "Something went wrong while processing your order";

		return handlerNativeResponse({ status: 500, message: errorMessage }, 500);
	}
}
