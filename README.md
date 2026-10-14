# MakeLifeEasy

**Current public concept preview:** [www.makelifeeasy.co.in](https://www.makelifeeasy.co.in/) — the preview shows planned experiences, not an operating marketplace. The site is currently hosted by Netlify; a Cloudflare Pages deployment is being prepared to remove the Netlify badge. Keep the current deployment available until a replacement is verified.

MakeLifeEasy Technologies India Private Limited is building products that make everyday discovery and community participation easier. The company website introduces **Product Store TN**, a planned city-led marketplace concept for discovering regional vendors and their products across Tamil Nadu. Tamil Nadu is the starting point, not a claim of current availability elsewhere: the concept aims to help vendors be discovered nearby and through statewide exploration, without promising reach, demand, or sales. As MakeLifeEasy grows, future regional experiences (potentially including Andhra Pradesh and Kerala) should be shaped with vendors and communities in those regions, alongside Tamil Nadu and with respect for each region's own language, culture, and identity.

The store experience is designed around choosing a city, finding nearby vendors, and switching between a home feed of followed local vendors and an Explore view of products across a region or Tamil Nadu. Customers and vendors can both browse the marketplace and search for products or vendors. Product cards identify the vendor; selecting the vendor name opens an illustrative vendor profile preview. A separate two-way profile preview shows how a customer profile could collect InventStore suggestions and invention/prototype entries with a clearly labeled illustrative InventScore, alongside the vendor profile view. Planned community features include customer and vendor dashboards, green verification markers for vendors who complete verification, vendor product and sales views, product likes, regional and statewide vendor leaderboards, and InventStore for sharing needs and product suggestions. InventStore is envisioned as a feature within Product Store TN.

The separate **IdeaStore** product is in development and has its own `/ideastore` concept page to keep the Product Store TN homepage focused. Its planned concept includes regional and Tamil Nadu-wide discovery of community members with high InventScore, prototype sharing, and a path for creators to connect with potential sponsors. Sponsorship is voluntary and never guaranteed. The IdeaStore discovery cards and prototype-to-sponsorship steps are illustrative previews, not live accounts, rankings, uploads, or sponsor connections.

These marketplace and community features are product plans, not live services. The homepage city selector, Home/Explore/leaderboard page tabs, product search, vendor search, clickable sample vendor labels, InventStore post preview, and customer/vendor profile switch are interface previews only. The `/ideastore` page separately previews regional and statewide discovery, the prototype journey, and the founder's initial prototypes. There are no connected vendor listings, verification, live marketplace search, accounts, persistent activity, actual InventScore data, rankings, prototype uploads, sponsor connections, sales analytics, orders, or payments.

## Product and prototype portfolio

- **Product Store TN** is the first product being introduced: a regional store concept that puts city-based vendor discovery and community profiles first.
- **IdeaStore** is a separate future product in development, envisioned to help surface high-InventScore community members and let creators share prototypes and explore voluntary sponsorship regionally and across Tamil Nadu.
- The `/ideastore` concept page shows the founder's four planned prototypes as early project work. Product 1 is Beauty, products 2 and 3 are Home essentials, and product 4 is Trendy. Preserve this order and the four-image naming scheme documented in [PRODUCT_IMAGE_GUIDE.txt](PRODUCT_IMAGE_GUIDE.txt). Product names and claims are not inferred from the images.
- The founder display name is **Aravindh Raam**. Any likes or follower counts in prototype components are labeled illustrative demo metrics.

Only a completed product that has been admin-approved and marked available may be purchasable once marketplace transactions are implemented. Progress status and sellability approval remain separate.

## Stack

- **Web:** Next.js App Router, React, TypeScript, Tailwind CSS.
- **API:** Python 3.12+, FastAPI, Pydantic v2 / pydantic-settings.
- **Data:** PostgreSQL, SQLAlchemy 2 async, Alembic migrations.
- **Access model:** superadmin, admin, user, seller, patron. Role checks belong in backend dependencies/services; frontend visibility is not authorization.
- **Uploads and billing:** environment-configured private S3-compatible storage and Stripe placeholders. No live payment or upload integration is enabled.

## Repository layout

```text
src/app/                  Next.js routes, landing page, and styles
backend/app/api/           Versioned API routes
backend/app/core/          Pydantic settings, authentication, and RBAC
backend/app/database/      Async SQLAlchemy engine and sessions
backend/app/models/        Persistence models
backend/app/schemas/       Pydantic request/response schemas
backend/app/repositories/  Data-access layer
backend/app/services/      Business rules and use cases
backend/alembic/           PostgreSQL migration configuration and revisions
backend/tests/             Backend tests
.env.example               Documented local configuration template
docker-compose.yml         Local PostgreSQL service
```

## Local development

For copy-and-run startup instructions, see [RUN_GUIDE.md](RUN_GUIDE.md).
For publishing the current concept site on Cloudflare Pages, see [PRODUCTION_DEPLOYMENT_GUIDE.md](PRODUCTION_DEPLOYMENT_GUIDE.md) and its companion [PUBLISHING_COST_ESTIMATE.md](PUBLISHING_COST_ESTIMATE.md).

### Requirements

- Node.js 20.9+ and npm.
- Python 3.12+.
- Docker Desktop or a local PostgreSQL 16 instance.

### 1. Configure environment

Copy `.env.example` to `.env`. These values are for local development only. Replace the JWT secret and configure provider credentials before deployment. Never commit `.env` or production secrets.

### 2. Start PostgreSQL

```bash
docker compose up -d db
```

The local database is available on `localhost:5432` with the development credentials in `docker-compose.yml`.

### 3. Run the web app

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` for the Product Store TN company homepage and `http://localhost:3000/ideastore` for the separate IdeaStore development preview.

### 4. Run the API

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\activate
pip install -e ".[dev]"
uvicorn app.main:app --reload --port 8000
```

The API runs at `http://localhost:8000`, OpenAPI docs at `/docs`, and the liveness endpoint at `/api/v1/health`.

### 5. Apply database migrations

From `backend/` with its virtual environment active:

```bash
alembic upgrade head
```

### 6. Checks

```bash
# From repository root
npm run lint
npm run build

# From backend/ with its virtual environment active
pytest
ruff check app tests
mypy app
```

## Configuration

All supported environment keys and safe local placeholders are listed in `.env.example`. Frontend-exposed values must use the `NEXT_PUBLIC_` prefix and must never contain secrets. Keep PostgreSQL credentials on the backend. Configure private object storage and short-lived signed URLs before accepting creator media. The backend must verify patron prices against the billing provider rather than trusting client input.

## Security and product status

- API roles are modeled in the backend. Protect sensitive endpoints with server-side authentication and role checks.
- Product progress is distinct from admin sellability approval. Only approved, available listings may be purchasable.
- Private storage, signed URLs, authorization, moderation, and watermarks are deterrents—not a guarantee against copying.
- Before public launch, implement complete auth and account recovery, email verification, abuse reporting, legal pages, billing webhooks, refunds/tax handling, and audit logging.
- Do not upload confidential trade secrets or assume public disclosure preserves patent rights.

## Current implementation scope

This is an early scaffold: a product-led company homepage, typed FastAPI foundation, PostgreSQL configuration and initial migrations, and RBAC primitives. It does **not** yet implement the Product Store TN marketplace, city-based vendor data, account flows, verification, product submission APIs, persistent likes or reposts, rankings, sales analytics, checkout, or admin review screens.
