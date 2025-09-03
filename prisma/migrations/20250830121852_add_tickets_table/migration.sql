/*
  Warnings:

  - You are about to drop the `event_seo` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."event_seo" DROP CONSTRAINT "event_seo_event_id_fkey";

-- DropTable
DROP TABLE "public"."event_seo";

-- CreateTable
CREATE TABLE "public"."tickets" (
    "id" UUID NOT NULL,
    "event_id" UUID NOT NULL,
    "type" TEXT NOT NULL,
    "face_value" DECIMAL(10,2) NOT NULL,
    "listing_price" DECIMAL(10,2) NOT NULL,
    "currency" CHAR(3) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'uploaded',
    "seller_id" UUID NOT NULL,
    "buyer_id" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tickets_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "tickets_event_id_idx" ON "public"."tickets"("event_id");

-- CreateIndex
CREATE INDEX "tickets_status_idx" ON "public"."tickets"("status");

-- CreateIndex
CREATE INDEX "tickets_seller_id_idx" ON "public"."tickets"("seller_id");

-- CreateIndex
CREATE INDEX "tickets_buyer_id_idx" ON "public"."tickets"("buyer_id");
