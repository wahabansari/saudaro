CREATE TABLE "catalog"."document_files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"content" "bytea" NOT NULL
);
--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD COLUMN "file_id" uuid;--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD COLUMN "sha256" text;--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD COLUMN "content_type" text;--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD COLUMN "size_bytes" integer;--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD COLUMN "uploaded_by" uuid;--> statement-breakpoint
ALTER TABLE "catalog"."exporters" ADD COLUMN "owner_user_id" uuid;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "owner_user_id" uuid;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "product_type" text DEFAULT 'general' NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "attributes" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "description_html" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "origin_country" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "certifications" text[] DEFAULT ARRAY[]::text[] NOT NULL;--> statement-breakpoint
CREATE INDEX "ix_products_owner" ON "catalog"."products" USING btree ("owner_user_id");--> statement-breakpoint
ALTER TABLE "catalog"."exporters" ADD CONSTRAINT "exporters_ownerUserId_unique" UNIQUE("owner_user_id");
--> statement-breakpoint
-- Signed-in sellers create and edit their own listings, so the runtime role may now write the seller and listing
-- tables (the service enforces ownership). Navigation, categories and incoterms stay read-only for it.
GRANT INSERT, UPDATE, DELETE ON "catalog"."exporters", "catalog"."products", "catalog"."price_tiers", "catalog"."documents", "catalog"."document_files" TO "catalog_svc";
