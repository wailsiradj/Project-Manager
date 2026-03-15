# SonaTrack | Energy Project Logistics

Enterprise-grade project tracking and financial analytics for industrial energy sectors (Sonatrach style).

## 🚀 One-Click Launch

### Development Mode (with hot reload)
```bash
docker compose up db app-dev
```

### Production Mode
```bash
docker compose up --build db app
```

### Reset Database (Empty all data)
To start with a clean database, set the `RESET_DB` environment variable:
```bash
RESET_DB=true docker compose up db app-dev
```

Or manually reset using the script:
```bash
# Using Node.js script
node scripts/reset-db.js

# Or using shell script (requires psql client)
chmod +x scripts/reset-db.sh
./scripts/reset-db.sh
```

## 🛠 Features
- **Strict Workflow**: Draft -> Active -> Completed lifecycle.
- **Financial Certification**: Smart PV (Monthly Valuation) with remaining balance auto-calculation.
- **Logistics Tracking**: Material node arrival and site deployment monitoring.
- **Workforce Management**: Worker assignment and attendance tracking with calendar view.
- **Analytics Dashboard**: Real-time KPIs, billing trends, and workforce metrics.
- **Premium UI**: Soft UI V2 with Dark Mode and Advanced Portfolio Filtering.

## 🔐 Credentials
- **Admin**: `admin` / `admin123` (create manually after reset)

## 📝 Data Persistence
All data operations are automatically saved to the database. The system uses:
- Prisma ORM for reliable database transactions
- Server Actions with proper `await` for data persistence
- Automatic schema synchronization on startup
