ALTER TABLE "catalog"."exporters" ADD COLUMN "certifications" text[] DEFAULT ARRAY[]::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "specifications" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD COLUMN "payment_terms" text DEFAULT '' NOT NULL;