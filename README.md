# MakeLifeEasy

MakeLifeEasy is both a product-discovery and idea-backing community and a multi-purpose store. Creators can share sketches, original design concepts, prototypes, and finished products; the community browses and votes; paid patrons may discover and choose to sponsor promising creators; and admin-approved finished products can be listed for sale across multiple categories.

## A clear path for every stakeholder

- **Creators and designers** can share sketches or digital design concepts without a physical prototype, as well as prototypes and finished products. Posts include images, descriptions, and progress such as idea, prototype in progress, prototype ready, or submitted for review.
- **Community members** browse public concepts and vote/support for free.
- **Patrons** opt into proposed paid membership for a curated view of top-supported work at any stage, creator contact, and sponsorship discovery. They can consider backing a concept before a prototype exists. Membership is optional; preview pricing is illustrative and no payment is collected yet. Sponsorship is a separate choice and is not guaranteed.
- **Sellers** can offer products across a growing range of store categories after the product passes the platform review process.
- **Admins** review submissions and approve products before they become purchasable. Superadmins manage platform administration and roles.
- **Customers** can browse the multi-purpose store and buy products only when a completed listing has been approved and is available. Store listings will show product details, images, seller-set pricing, and availability.

The homepage reserves four cards for the founder's initial products, all marked as prototypes in progress. Each has four selectable image views and a category filter: Beauty, Home essentials (products 2 and 3), and Trendy. The artwork is temporary placeholder illustration; add product names and descriptions when supplied. Follow [PRODUCT_IMAGE_GUIDE.txt](PRODUCT_IMAGE_GUIDE.txt) for the ordered filenames and replacement steps.

> Watermarks and access controls can deter unauthorized copying but cannot guarantee that public content cannot be captured. Copyright generally protects the expression of an idea, not the underlying idea itself. Seek legal advice before sharing confidential or patent-sensitive details.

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

Visit `http://localhost:3000`. The responsive homepage explains the creator, community, patron, review, and marketplace journeys. Account registration, persisted voting, checkout, and product purchasing are not implemented yet.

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

This is the initial scaffold: a stakeholder-oriented landing page, typed FastAPI foundation, PostgreSQL configuration and initial migrations, and RBAC primitives. It does **not** yet implement account flows, product submission APIs, persistent votes, patron billing, checkout, or admin review screens.
