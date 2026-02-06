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

# Optionally reset database if RESET_DB environment variable is set
if [ "$RESET_DB" = "true" ]; then
  echo "🗑️  Resetting database (clearing all data)..."
  npx prisma@6.4.0 db execute --stdin <<EOF
DO \$\$ 
DECLARE
    r RECORD;
BEGIN
    FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') 
    LOOP
        EXECUTE 'TRUNCATE TABLE ' || quote_ident(r.tablename) || ' CASCADE';
    END LOOP;
END \$\$;
EOF
  echo "✅ Database cleared."
fi

echo "🚀 SonaTrack system online. Starting primary server..."
exec node server.js
