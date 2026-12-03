# AgriChain

A responsive farm-to-consumer demo for Tamil Nadu, with a React frontend and a FastAPI backend. It supports farmer, society/buyer, transporter, and consumer roles. Integrations are adapter-based so demo services can later be replaced without putting external-service calls in business logic.

## Frontend

```bash
npm install
npm run dev
```

The application is also compatible with pnpm:

```bash
pnpm install
pnpm dev
```

The frontend is currently a self-contained demo. Backend API configuration is centralized in `src/config.ts`; the backend runs at `http://127.0.0.1:8000`.

## Backend setup (Windows PowerShell)

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
alembic upgrade head
python -m app.seed
uvicorn app.main:app --reload
```

API documentation is available at `http://127.0.0.1:8000/docs`. To run backend tests from the `backend` folder:

```powershell
pytest
```

`backend/.env.example` defaults to `DEMO_MODE=true` and a local SQLite database. Do not commit `.env` files. Set `DATABASE_URL` to a PostgreSQL SQLAlchemy URL when preparing a deployment; the models use SQLAlchemy types that work with SQLite and PostgreSQL.

## Phase 1 backend scope

- SQLAlchemy models cover users, batches and trace events, mandi prices, ledger, demands/commitments/bids, cold hubs/bookings, orders/escrow, trust, standing orders, loads/waybills, weather alerts, notifications, and group buys.
- Alembic migration scaffold and an idempotent demo seed script create 12 farmers across Sulur, Annur, and Palladam; four societies; four transporters; two hubs; five crops; orders in sample states; and three months of ledger data.
- Adapter interfaces separate demo and real auth, escrow, mandi prices, weather, notifications, and grading. Real adapters fail explicitly with TODOs. Demo grading is clearly marked as a placeholder; image-based OpenCV grading is planned for Phase 2.
- Initial API routes expose health/config, seeded demo users, demo login, mandi price fixtures, adapter mode, and QR image generation.
- Profit ranking and location-based harvest pooling are pure domain functions with focused tests.

The current UI still uses its existing browser-local demo state. Wiring its feature screens to API endpoints is intentionally outside this backend-focused Phase 1 pass.
# agrichain
