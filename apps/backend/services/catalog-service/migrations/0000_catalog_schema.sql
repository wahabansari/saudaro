-- The schema is created by db:bootstrap (the migrator role owns it but has no database-level CREATE).
CREATE TABLE "catalog"."categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"icon" text NOT NULL,
	"position" smallint NOT NULL,
	CONSTRAINT "categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "catalog"."documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exporter_id" uuid NOT NULL,
	"product_id" uuid,
	"name" text NOT NULL,
	"kind" text NOT NULL,
	"size_label" text NOT NULL,
	"status" text NOT NULL,
	"note" text,
	"position" smallint DEFAULT 0 NOT NULL,
	CONSTRAINT "documents_status_check" CHECK ("catalog"."documents"."status" in ('valid','expired','pending'))
);
--> statement-breakpoint
CREATE TABLE "catalog"."exporters" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"city" text NOT NULL,
	"country_code" char(2) NOT NULL,
	"country_name" text NOT NULL,
	"supplier_type" text NOT NULL,
	"years_in_business" integer NOT NULL,
	"member_since" integer NOT NULL,
	"verified_levels" smallint DEFAULT 0 NOT NULL,
	"rating" numeric(2, 1) NOT NULL,
	"response_hours" integer NOT NULL,
	"completed_deals" integer DEFAULT 0 NOT NULL,
	"about" text DEFAULT '' NOT NULL,
	CONSTRAINT "exporters_slug_unique" UNIQUE("slug"),
	CONSTRAINT "exporters_supplier_type_check" CHECK ("catalog"."exporters"."supplier_type" in ('Manufacturer','Trading company','Group / multi-factory')),
	CONSTRAINT "exporters_verified_levels_check" CHECK ("catalog"."exporters"."verified_levels" between 0 and 4),
	CONSTRAINT "exporters_country_code_check" CHECK ("catalog"."exporters"."country_code" ~ '^[A-Z]{2}$')
);
--> statement-breakpoint
CREATE TABLE "catalog"."incoterms" (
	"code" char(3) PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"position" smallint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "catalog"."nav_columns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"menu_key" text NOT NULL,
	"title" text NOT NULL,
	"tone" text DEFAULT 'default' NOT NULL,
	"position" smallint NOT NULL,
	CONSTRAINT "uq_nav_columns_menu_position" UNIQUE("menu_key","position"),
	CONSTRAINT "nav_columns_tone_check" CHECK ("catalog"."nav_columns"."tone" in ('default','grey'))
);
--> statement-breakpoint
CREATE TABLE "catalog"."nav_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"column_id" uuid NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"href" text NOT NULL,
	"position" smallint NOT NULL,
	CONSTRAINT "uq_nav_items_column_position" UNIQUE("column_id","position")
);
--> statement-breakpoint
CREATE TABLE "catalog"."nav_menus" (
	"key" text PRIMARY KEY NOT NULL,
	"label" text NOT NULL,
	"surfaces" text[] DEFAULT ARRAY['public']::text[] NOT NULL,
	"position" smallint NOT NULL,
	CONSTRAINT "nav_menus_surfaces_check" CHECK ("catalog"."nav_menus"."surfaces" <@ ARRAY['public','app']::text[] and cardinality("catalog"."nav_menus"."surfaces") > 0)
);
--> statement-breakpoint
CREATE TABLE "catalog"."price_tiers" (
	"product_id" uuid NOT NULL,
	"min_qty" numeric(14, 2) NOT NULL,
	"max_qty" numeric(14, 2),
	"unit_price" numeric(14, 2) NOT NULL,
	CONSTRAINT "price_tiers_product_id_min_qty_pk" PRIMARY KEY("product_id","min_qty"),
	CONSTRAINT "price_tiers_range_check" CHECK ("catalog"."price_tiers"."max_qty" is null or "catalog"."price_tiers"."max_qty" >= "catalog"."price_tiers"."min_qty"),
	CONSTRAINT "price_tiers_price_check" CHECK ("catalog"."price_tiers"."unit_price" >= 0)
);
--> statement-breakpoint
CREATE TABLE "catalog"."products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"category_id" uuid NOT NULL,
	"subcategory_id" uuid,
	"exporter_id" uuid NOT NULL,
	"hs_code" text NOT NULL,
	"kind" text,
	"currency" char(3) DEFAULT 'USD' NOT NULL,
	"unit" text NOT NULL,
	"moq" numeric(14, 2) NOT NULL,
	"moq_unit" text NOT NULL,
	"incoterm" char(3) NOT NULL,
	"incoterm_place" text DEFAULT '' NOT NULL,
	"lead_time_min_days" integer NOT NULL,
	"lead_time_max_days" integer NOT NULL,
	"packing" text DEFAULT '' NOT NULL,
	"sample_available" boolean DEFAULT false NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "products_slug_unique" UNIQUE("slug"),
	CONSTRAINT "products_status_check" CHECK ("catalog"."products"."status" in ('active','draft')),
	CONSTRAINT "products_kind_check" CHECK ("catalog"."products"."kind" is null or "catalog"."products"."kind" in ('rice','spice','salt')),
	CONSTRAINT "products_lead_time_check" CHECK ("catalog"."products"."lead_time_min_days" <= "catalog"."products"."lead_time_max_days")
);
--> statement-breakpoint
CREATE TABLE "catalog"."reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exporter_id" uuid NOT NULL,
	"buyer_type" text NOT NULL,
	"buyer_country" text NOT NULL,
	"rating" smallint NOT NULL,
	"body" text NOT NULL,
	"position" smallint DEFAULT 0 NOT NULL,
	CONSTRAINT "reviews_rating_check" CHECK ("catalog"."reviews"."rating" between 1 and 5)
);
--> statement-breakpoint
CREATE TABLE "catalog"."subcategories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"category_id" uuid NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"position" smallint NOT NULL,
	CONSTRAINT "uq_subcategories_category_slug" UNIQUE("category_id","slug")
);
--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD CONSTRAINT "documents_exporter_id_exporters_id_fk" FOREIGN KEY ("exporter_id") REFERENCES "catalog"."exporters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."documents" ADD CONSTRAINT "documents_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "catalog"."products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."nav_columns" ADD CONSTRAINT "nav_columns_menu_key_nav_menus_key_fk" FOREIGN KEY ("menu_key") REFERENCES "catalog"."nav_menus"("key") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."nav_items" ADD CONSTRAINT "nav_items_column_id_nav_columns_id_fk" FOREIGN KEY ("column_id") REFERENCES "catalog"."nav_columns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."price_tiers" ADD CONSTRAINT "price_tiers_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "catalog"."products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD CONSTRAINT "products_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "catalog"."categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD CONSTRAINT "products_subcategory_id_subcategories_id_fk" FOREIGN KEY ("subcategory_id") REFERENCES "catalog"."subcategories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD CONSTRAINT "products_exporter_id_exporters_id_fk" FOREIGN KEY ("exporter_id") REFERENCES "catalog"."exporters"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."products" ADD CONSTRAINT "products_incoterm_incoterms_code_fk" FOREIGN KEY ("incoterm") REFERENCES "catalog"."incoterms"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."reviews" ADD CONSTRAINT "reviews_exporter_id_exporters_id_fk" FOREIGN KEY ("exporter_id") REFERENCES "catalog"."exporters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog"."subcategories" ADD CONSTRAINT "subcategories_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "catalog"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "ix_documents_exporter" ON "catalog"."documents" USING btree ("exporter_id");--> statement-breakpoint
CREATE INDEX "ix_documents_product" ON "catalog"."documents" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "ix_products_category" ON "catalog"."products" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "ix_products_exporter" ON "catalog"."products" USING btree ("exporter_id");--> statement-breakpoint
CREATE INDEX "ix_reviews_exporter" ON "catalog"."reviews" USING btree ("exporter_id");