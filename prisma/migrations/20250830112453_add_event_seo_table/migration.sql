-- CreateTable
CREATE TABLE "public"."event_seo" (
    "id" UUID NOT NULL,
    "country_code" CHAR(2) NOT NULL,
    "city_slug" TEXT NOT NULL,
    "event_slug" TEXT NOT NULL,
    "event_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "event_seo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "event_seo_country_code_city_slug_idx" ON "public"."event_seo"("country_code", "city_slug");

-- CreateIndex
CREATE INDEX "event_seo_event_id_idx" ON "public"."event_seo"("event_id");

-- CreateIndex
CREATE UNIQUE INDEX "event_seo_country_code_city_slug_event_slug_key" ON "public"."event_seo"("country_code", "city_slug", "event_slug");

-- AddForeignKey
ALTER TABLE "public"."event_seo" ADD CONSTRAINT "event_seo_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE CASCADE ON UPDATE CASCADE;
