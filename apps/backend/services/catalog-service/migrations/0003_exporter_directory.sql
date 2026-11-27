ALTER TABLE "catalog"."exporters" ADD COLUMN "region" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "catalog"."exporters" ADD COLUMN "focus" text[] DEFAULT ARRAY[]::text[] NOT NULL;