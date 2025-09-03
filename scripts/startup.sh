#!/bin/bash

# Startup script for NestJS application with Prisma
# This script handles database provisioning and application startup

set -e

echo "🚀 Starting NestJS application with database provisioning..."

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
until npx prisma db push --accept-data-loss 2>/dev/null; do
  echo "Database is not ready yet. Retrying in 2 seconds..."
  sleep 2
done

echo "✅ Database is ready and schema is up to date"

# Generate Prisma client (in case it's not generated or needs updating)
echo "🔧 Generating Prisma client..."
npx prisma generate

echo "✅ Prisma client generated successfully"

# Check if we should seed the database (optional - set SEED_DATABASE=true to enable)
if [ "$SEED_DATABASE" = "true" ]; then
  echo "🌱 Seeding database..."
  npm run db:seed
  echo "✅ Database seeded successfully"
fi

# Start the application
echo "🎯 Starting NestJS application..."
exec npm run start:dev