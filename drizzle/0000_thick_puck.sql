CREATE TYPE "public"."InventoryLogType" AS ENUM('PURCHASE', 'SALE', 'ADJUSTMENT');--> statement-breakpoint
CREATE TYPE "public"."OrderStatus" AS ENUM('PENDING', 'COMPLETED', 'CANCELLED', 'REFUNDED');--> statement-breakpoint
CREATE TYPE "public"."PaymentMethod" AS ENUM('PROCESSOR', 'TRANSFER', 'POS', 'CASH');--> statement-breakpoint
CREATE TYPE "public"."PaymentStatus" AS ENUM('PENDING', 'PAID', 'PARTIALLY_PAID', 'REFUNDED', 'FAILED', 'SUCCESS');--> statement-breakpoint
CREATE TYPE "public"."ProductType" AS ENUM('PART', 'TRUCK');--> statement-breakpoint
CREATE TYPE "public"."RoleType" AS ENUM('CLIENT', 'MANAGER', 'SALES', 'ADMIN');--> statement-breakpoint
CREATE TYPE "public"."StatusType" AS ENUM('PENDING', 'PROCESSING', 'DENIED', 'COMPLETED');--> statement-breakpoint
CREATE TABLE "accounts" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"type" text,
	"provider" text NOT NULL,
	"provider_account_id" text NOT NULL,
	"token_type" text,
	"refresh_token" text,
	"access_token" text,
	"expires_at" integer,
	"scope" text,
	"id_token" text,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customers" (
	"id" text PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"phone" text,
	"address" text,
	"taxId" text,
	"businessName" text,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inventory_logs" (
	"id" text PRIMARY KEY NOT NULL,
	"productId" text NOT NULL,
	"quantity" integer NOT NULL,
	"type" "InventoryLogType" DEFAULT 'PURCHASE' NOT NULL,
	"reference" text,
	"notes" text,
	"userId" text NOT NULL,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE "medias" (
	"id" text PRIMARY KEY NOT NULL,
	"url" varchar(5000),
	"productId" text NOT NULL,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" text PRIMARY KEY NOT NULL,
	"orderId" text NOT NULL,
	"productId" text NOT NULL,
	"quantity" integer NOT NULL,
	"unitPrice" numeric(20, 2) NOT NULL,
	"discount" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"totalPrice" numeric(20, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" text PRIMARY KEY NOT NULL,
	"orderNumber" text NOT NULL,
	"date" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"subtotal" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"taxAmount" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"discountAmount" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"totalAmount" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"status" "OrderStatus" DEFAULT 'PENDING' NOT NULL,
	"paymentStatus" "PaymentStatus" DEFAULT 'PENDING' NOT NULL,
	"customerId" text,
	"notes" text,
	"userId" text NOT NULL,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "PasswordResets" (
	"id" text PRIMARY KEY NOT NULL,
	"email" varchar(255),
	"code" varchar(255),
	"expiredAt" timestamp (3),
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"id" text PRIMARY KEY NOT NULL,
	"orderId" text NOT NULL,
	"amount" numeric(20, 2) NOT NULL,
	"method" "PaymentMethod" NOT NULL,
	"status" "PaymentStatus" DEFAULT 'PENDING' NOT NULL,
	"reference" text,
	"notes" text,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"sku" text NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"description" text,
	"category" varchar(255),
	"productType" "ProductType" DEFAULT 'TRUCK' NOT NULL,
	"price" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"discountPrice" numeric(20, 2) DEFAULT '0.00' NOT NULL,
	"currentStock" integer DEFAULT 0 NOT NULL,
	"minimumStock" integer DEFAULT 0 NOT NULL,
	"manufacturer" varchar(255),
	"model" varchar(255),
	"engineNumber" varchar(255),
	"year" varchar(4),
	"condition" varchar(100),
	"hours" integer,
	"isBucket" boolean DEFAULT false NOT NULL,
	"isExterior" boolean DEFAULT false NOT NULL,
	"isRops" boolean DEFAULT false NOT NULL,
	"specifications" jsonb,
	"isActive" boolean DEFAULT true NOT NULL,
	"isFeatured" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Quote" (
	"id" text PRIMARY KEY NOT NULL,
	"productId" text NOT NULL,
	"referenceCode" varchar(8) NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"message" text,
	"status" "StatusType" DEFAULT 'PENDING' NOT NULL,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"session_token" text NOT NULL,
	"access_token" text,
	"expires" timestamp (3) NOT NULL,
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(255),
	"username" varchar(255),
	"email" varchar(255),
	"phone" text,
	"password" text,
	"verified" boolean DEFAULT false,
	"verificationCode" varchar(6),
	"emailVerified" timestamp (3),
	"avatar" text,
	"role" "RoleType" DEFAULT 'CLIENT',
	"createdAt" timestamp (3) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp (3) NOT NULL,
	"passwordResetToken" text,
	"passwordResetAt" timestamp (3)
);
--> statement-breakpoint
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "inventory_logs" ADD CONSTRAINT "inventory_logs_productId_products_id_fk" FOREIGN KEY ("productId") REFERENCES "public"."products"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "inventory_logs" ADD CONSTRAINT "inventory_logs_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "medias" ADD CONSTRAINT "medias_productId_products_id_fk" FOREIGN KEY ("productId") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_orderId_orders_id_fk" FOREIGN KEY ("orderId") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_productId_products_id_fk" FOREIGN KEY ("productId") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_customerId_customers_id_fk" FOREIGN KEY ("customerId") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_orderId_orders_id_fk" FOREIGN KEY ("orderId") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "Quote" ADD CONSTRAINT "Quote_productId_products_id_fk" FOREIGN KEY ("productId") REFERENCES "public"."products"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
CREATE UNIQUE INDEX "accounts_provider_provider_account_id_key" ON "accounts" USING btree ("provider","provider_account_id");--> statement-breakpoint
CREATE UNIQUE INDEX "customers_code_key" ON "customers" USING btree ("code");--> statement-breakpoint
CREATE UNIQUE INDEX "customers_email_key" ON "customers" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "medias_productId_id_key" ON "medias" USING btree ("productId","id");--> statement-breakpoint
CREATE UNIQUE INDEX "order_items_orderId_productId_key" ON "order_items" USING btree ("orderId","productId");--> statement-breakpoint
CREATE INDEX "orders_customerId_date_idx" ON "orders" USING btree ("customerId","date");--> statement-breakpoint
CREATE UNIQUE INDEX "orders_orderNumber_key" ON "orders" USING btree ("orderNumber");--> statement-breakpoint
CREATE UNIQUE INDEX "PasswordResets_id_key" ON "PasswordResets" USING btree ("id");--> statement-breakpoint
CREATE UNIQUE INDEX "products_sku_key" ON "products" USING btree ("sku");--> statement-breakpoint
CREATE UNIQUE INDEX "products_slug_key" ON "products" USING btree ("slug");--> statement-breakpoint
CREATE UNIQUE INDEX "sessions_session_token_key" ON "sessions" USING btree ("session_token");--> statement-breakpoint
CREATE UNIQUE INDEX "users_email_key" ON "users" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "users_username_key" ON "users" USING btree ("username");--> statement-breakpoint
CREATE UNIQUE INDEX "users_verificationCode_key" ON "users" USING btree ("verificationCode");--> statement-breakpoint
CREATE UNIQUE INDEX "users_id_key" ON "users" USING btree ("id");--> statement-breakpoint
CREATE UNIQUE INDEX "users_email_username_verificationCode_passwordResetToken_key" ON "users" USING btree ("email","username","verificationCode","passwordResetToken");--> statement-breakpoint
CREATE INDEX "users_email_username_verificationCode_passwordResetToken_idx" ON "users" USING btree ("email","username","verificationCode","passwordResetToken");