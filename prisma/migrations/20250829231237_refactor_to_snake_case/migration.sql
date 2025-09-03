/*
  Warnings:

  - The primary key for the `artist_events` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `artistId` on the `artist_events` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `artist_events` table. All the data in the column will be lost.
  - You are about to drop the column `eventId` on the `artist_events` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `artists` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `artists` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `endDate` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `startsAt` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `venueId` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `countryCode` on the `venues` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `venues` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `venues` table. All the data in the column will be lost.
  - Added the required column `artist_id` to the `artist_events` table without a default value. This is not possible if the table is not empty.
  - Added the required column `event_id` to the `artist_events` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `artists` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `events` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `venues` table without a default value. This is not possible if the table is not empty.

*/

-- Step 1: Add new snake_case columns to artists table
ALTER TABLE "public"."artists" 
ADD COLUMN "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

-- Step 2: Copy data from camelCase to snake_case columns for artists
UPDATE "public"."artists" 
SET "created_at" = "createdAt", "updated_at" = "updatedAt";

-- Step 3: Make the new columns NOT NULL and remove defaults
ALTER TABLE "public"."artists" 
ALTER COLUMN "created_at" SET NOT NULL,
ALTER COLUMN "updated_at" SET NOT NULL,
ALTER COLUMN "created_at" DROP DEFAULT,
ALTER COLUMN "updated_at" DROP DEFAULT;

-- Step 4: Add new snake_case columns to venues table
ALTER TABLE "public"."venues" 
ADD COLUMN "country_code" CHAR(2),
ADD COLUMN "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

-- Step 5: Copy data from camelCase to snake_case columns for venues
UPDATE "public"."venues" 
SET "country_code" = "countryCode", "created_at" = "createdAt", "updated_at" = "updatedAt";

-- Step 6: Make the new columns NOT NULL and remove defaults (except country_code which is nullable)
ALTER TABLE "public"."venues" 
ALTER COLUMN "created_at" SET NOT NULL,
ALTER COLUMN "updated_at" SET NOT NULL,
ALTER COLUMN "created_at" DROP DEFAULT,
ALTER COLUMN "updated_at" DROP DEFAULT;

-- Step 7: Add new snake_case columns to events table
ALTER TABLE "public"."events" 
ADD COLUMN "starts_at" TIMESTAMP(3),
ADD COLUMN "end_date" TIMESTAMP(3),
ADD COLUMN "venue_id" UUID,
ADD COLUMN "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

-- Step 8: Copy data from camelCase to snake_case columns for events
UPDATE "public"."events" 
SET "starts_at" = "startsAt", 
    "end_date" = "endDate", 
    "venue_id" = "venueId", 
    "created_at" = "createdAt", 
    "updated_at" = "updatedAt";

-- Step 9: Make the new columns NOT NULL and remove defaults (except nullable ones)
ALTER TABLE "public"."events" 
ALTER COLUMN "created_at" SET NOT NULL,
ALTER COLUMN "updated_at" SET NOT NULL,
ALTER COLUMN "created_at" DROP DEFAULT,
ALTER COLUMN "updated_at" DROP DEFAULT;

-- Step 10: Add new snake_case columns to artist_events table
ALTER TABLE "public"."artist_events" 
ADD COLUMN "artist_id" UUID,
ADD COLUMN "event_id" UUID,
ADD COLUMN "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

-- Step 11: Copy data from camelCase to snake_case columns for artist_events
UPDATE "public"."artist_events" 
SET "artist_id" = "artistId", 
    "event_id" = "eventId", 
    "created_at" = "createdAt";

-- Step 12: Make the new columns NOT NULL and remove defaults
ALTER TABLE "public"."artist_events" 
ALTER COLUMN "artist_id" SET NOT NULL,
ALTER COLUMN "event_id" SET NOT NULL,
ALTER COLUMN "created_at" SET NOT NULL,
ALTER COLUMN "created_at" DROP DEFAULT;

-- Step 13: Drop foreign key constraints
ALTER TABLE "public"."artist_events" DROP CONSTRAINT "artist_events_artistId_fkey";
ALTER TABLE "public"."artist_events" DROP CONSTRAINT "artist_events_eventId_fkey";
ALTER TABLE "public"."events" DROP CONSTRAINT "events_venueId_fkey";

-- Step 14: Drop primary key constraint on artist_events
ALTER TABLE "public"."artist_events" DROP CONSTRAINT "artist_events_pkey";

-- Step 15: Drop old camelCase columns
ALTER TABLE "public"."artists" 
DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

ALTER TABLE "public"."venues" 
DROP COLUMN "countryCode",
DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

ALTER TABLE "public"."events" 
DROP COLUMN "createdAt",
DROP COLUMN "endDate",
DROP COLUMN "startsAt",
DROP COLUMN "updatedAt",
DROP COLUMN "venueId";

ALTER TABLE "public"."artist_events" 
DROP COLUMN "artistId",
DROP COLUMN "createdAt",
DROP COLUMN "eventId";

-- Step 16: Add new primary key constraint on artist_events
ALTER TABLE "public"."artist_events" 
ADD CONSTRAINT "artist_events_pkey" PRIMARY KEY ("artist_id", "event_id");

-- Step 17: Add back foreign key constraints with new column names
ALTER TABLE "public"."events" 
ADD CONSTRAINT "events_venue_id_fkey" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "public"."artist_events" 
ADD CONSTRAINT "artist_events_artist_id_fkey" FOREIGN KEY ("artist_id") REFERENCES "public"."artists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "public"."artist_events" 
ADD CONSTRAINT "artist_events_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE CASCADE ON UPDATE CASCADE;