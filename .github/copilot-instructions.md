# MakeLifeEasy project guidance

- Frontend: Next.js App Router, TypeScript, and Tailwind CSS. Keep landing-page copy clear for first-time visitors and describe creator, free community, paid patron, seller, and customer journeys separately.
- Backend: Python 3.12+, FastAPI, SQLAlchemy 2 async, and Pydantic v2. Use Pydantic models/settings for API boundaries and configuration; fully annotate Python functions and data structures. Keep route handlers thin and place business rules in services and persistence in repositories.
- PostgreSQL is the source of truth. Never expose database credentials, signing keys, billing secrets, or storage credentials to browser code.
- Enforce authentication and RBAC on the backend for every protected action. Supported roles: superadmin, admin, user, seller, patron. Frontend role-based visibility is not authorization.
- Keep progress status separate from sellability approval. Only an admin-approved, available product may be purchasable.
- Patron membership is paid and optional; voting/browsing remain free. Do not present illustrative prices or provider placeholders as a live charge or implemented billing.
- MakeLifeEasy is primarily a multi-purpose store; idea discovery/funding is a complementary feature. Do not limit future marketplace listings to the four initial prototypes. Designers may share concept-only work without a physical prototype, and patron sponsorship is voluntary, separate from membership, and never guaranteed.
- The homepage represents the founder's four planned prototypes: product 1 is Beauty, products 2 and 3 are Home essentials, and product 4 is Trendy. Preserve that order and their four-image naming scheme documented in `PRODUCT_IMAGE_GUIDE.txt`; do not invent product names, descriptions, or claims beyond those details.
- The founder/creator display name requested for the demo profile is Aravindh Raam. The four initial ideas/prototypes are real project facts; any likes/follower counts used before live data exists must be clearly labeled illustrative demo metrics.
- Watermarks and access controls deter copying but cannot make public content theft-proof. Avoid promising confidentiality or legal protection.
- Add tests for authorization, product workflow transitions, and service rules. Update README and `.env.example` when configuration or setup changes.
