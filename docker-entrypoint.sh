#!/bin/sh

# Exit on any error
set -e

echo "🚀 SonaTrack Node Initializing..."

# Wait for DB to be healthy
echo "Waiting for database connectivity..."
until nc -z db 5432; do
  echo "Database node unreachable - retrying..."
  sleep 2
done

echo "✅ Database connectivity verified."

# Sync Database Schema
echo "Syncing industrial schema..."
npx prisma@6.4.0 db push --accept-data-loss --skip-generate

# Run Deep Seeding
echo "Executing industrial seeding protocol..."
node prisma/seed.js

echo "🚀 SonaTrack system online. Starting primary server..."
exec node server.js
