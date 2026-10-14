# Production deployment guide

This guide publishes the **current MakeLifeEasy Technologies India Private Limited company/concept website** with a temporary free URL first. It does not deploy a live marketplace: current product listings, InventStore, profiles, scores, and IdeaStore are illustrative previews. The frontend does not currently call the FastAPI API.

## Recommended starting point: one company link

- **Goal:** publish the company/concept site today so you can share a link with your business team and interested sellers.
- **Current live link:** [makelifeeasy-technologies-india.netlify.app](https://makelifeeasy-technologies-india.netlify.app/) (publicly checked; `/` and `/ideastore` return HTTP 200 without login).
- **Web host:** Netlify Free currently advertises a 300-credit monthly allowance and supports Next.js. Confirm plan eligibility for the company's use during signup, and keep paid-credit auto-recharge off.
- **Temporary address:** Netlify provides a `*.netlify.app` address at no domain purchase cost. It is suitable for an initial concept preview; later connect a domain the company owns.
- **Long-term domain:** `makelifeeasy.com` is already registered (RDAP checked 14 October 2026; listed expiry 30 May 2027). The public record does not identify its registrant. If you or the company already own it, connect it through that registrar; otherwise it is not available as a normal registration now. Do not assume it will become available on expiry or spend on a broker without setting a safe budget.
- **API/database:** do not deploy for this first website release. The current FastAPI API has a health endpoint only, and the frontend does not consume it.
- **Spend today:** **₹0**, if the account is eligible, usage remains within the Free plan, and no paid add-ons/credit auto-recharge are enabled. See [PUBLISHING_COST_ESTIMATE.md](./PUBLISHING_COST_ESTIMATE.md).

The long-term company domain should stay under company ownership, even if the hosting provider changes. The exact `.com` is registered at present; if it is not already yours, publish the first link on the temporary subdomain and pursue the `.com` separately only if/when practical.

### How long does this free link last?

Netlify does not display a fixed trial countdown for this deployment. It is a free-plan site, not a prepaid one-year hosting package. It should keep serving the public site while the account/project remains active and in good standing, the site complies with current terms, and usage stays within the plan limits. Free usage is limited and plan terms can change, so check the dashboard's monthly credit usage, account emails, and site status. Do not enable auto-recharge. No third-party free host can promise indefinite availability or a contractual uptime level on a free plan.

The GitHub repository is connected to the Netlify project. The deployed production version is from branch `dev-2` at commit `de8b2a8`. Future pushes to the configured production branch should trigger a new build and publish; check the Deploys page after pushing, and test the live URL. If the new deployment fails, the prior successful deploy can be restored from Netlify's deploy history.

## 1. Pre-deployment checks

1. Make sure the intended commit is pushed to the GitHub repository and that the production branch is the branch you mean to publish. This repository has used `dev-2`; confirm the current branch and select it intentionally.
2. From the repository root, run:

   ```bash
   npm ci
   npm run lint
   npm run build
   ```

3. Review all concept labels, sample metrics, prototype image rights, company details, contact information, and links. Do not present mock vendors, InventScore/Seller Score, rankings, verification, sponsorship, orders, or sales as live.
4. Ensure `.env` and credentials are not tracked or exposed. Never place JWT, database, billing, or storage secrets in a `NEXT_PUBLIC_*` variable.
5. Confirm the company's name, domain, hosting account, and billing profile are controlled by an authorized company owner. Enable two-factor authentication on GitHub, the registrar, and Vercel.

## 2. Deploy the frontend to Netlify Free

1. Create or sign in to a company-controlled Netlify account using accurate account/company details. Netlify's Free plan is listed for an individual, while its self-serve agreement allows a customer to enter on behalf of a company; confirm eligibility for this use during signup.
2. Import `RAAM2003/MakeLifeEasy` from GitHub. Grant access only to the repository required for deployment.
3. Configure the project:
   - Framework preset: **Next.js**
   - Root directory: repository root (the directory containing `package.json`)
   - Install command: `npm ci`
   - Build command: `npm run build`
   - Publish/output directory: let Netlify's Next.js adapter configure it; do not force a static `out` directory
   - Production branch: explicitly select the branch approved for release
4. Do not add a payment method or paid credit pack for the initial deployment. Confirm auto-recharge is disabled and review the monthly usage/credit controls. Free currently lists 300 credits/month; deploys and traffic consume credits.
5. No production API URL is required for the current frontend. `NEXT_PUBLIC_API_URL` in `.env.example` is a local placeholder and is not currently used by the frontend. Do not point production UI at localhost.
6. Deploy and test `/` and `/ideastore`, all links, the guided tour, InventStore entry point, profile and marketplace previews, and Back to top. Verify direct route loads, images, browser console, and phone/desktop widths.
7. Copy the public `*.netlify.app` URL and send it to the business team as a clearly labeled concept preview.

## 3. Connect the domain

1. Obtain a domain only when the company can safely afford it. The exact `makelifeeasy.com` is currently registered and cannot be bought as an ordinary registration unless you already own it. Any aftermarket offer is unknown; confirm seller, transfer, and total cost before payment.
2. When the company lawfully owns a domain, add it in Netlify project **Domain management**.
3. Follow the exact DNS record instructions shown by Netlify for that project. DNS values can differ; do not copy records from another project or change nameservers unless the provider's instructions require it.
4. Choose one canonical hostname (`www` or apex) and configure the other to redirect to it.
5. Wait for DNS verification and the provider-issued HTTPS certificate. Test both `https://` hostnames, the redirect, and HTTP-to-HTTPS behavior before announcing the domain.

## 4. Production release and ongoing operations

1. Confirm the verified deployment is published from the approved branch.
2. Re-test the custom domain and key pages in a private/incognito browser session and on a phone.
3. Monitor monthly usage and credits. Do not enable auto-recharge; if the free allowance is exhausted, pause and assess before upgrading.
4. Keep domain renewal and recovery details current once a company-owned domain is acquired. Restrict transfer and DNS changes to authorized owners.
5. For a bad release, use Netlify's deploy history to restore a prior deploy, then fix and redeploy from Git.
6. Keep a record of who can publish, update ownership when team members change, and review provider terms and pricing before renewal.

For the current deployment, the approved branch is `dev-2`. If you later choose another production branch, change the Netlify branch setting deliberately and verify the first deploy before sharing that change.

## Grow the site without changing the company link

Start with the company overview, what MakeLifeEasy is building, the current Product Store TN concept, a clear contact route, and honest labels for planned/demo features. As the work becomes real, add product and company information to the same site:

- Keep the company overview at the root domain, such as `https://makelifeeasy.com/` if the company later obtains it.
- Add focused pages such as `/product-store-tn` and `/ideastore` when their content is ready; keep IdeaStore clearly marked as in development until it is implemented.
- If/when a customer-facing web application is built, consider a separate subdomain such as `app.makelifeeasy.com`. Keep the marketing site at the root.
- If/when the API is ready, use a separate API hostname such as `api.makelifeeasy.com`; do not publish credentials or database endpoints.
- Use one canonical hostname and permanent redirects for alternatives. Update social profiles and printed materials to use the company-owned domain.

This staged approach gives you a shareable company presence now, while avoiding a promise that the marketplace is already operational.

## 6. When the backend is ready

Do not treat the existing API scaffold as the marketplace backend. The current FastAPI API exposes a health endpoint; authentication flows, marketplace operations, vendor verification, uploads, persistence workflows, and payments are not a complete production service.

Before exposing the API publicly:

1. Implement and test required business functionality, backend authorization/RBAC, input validation, rate limiting, abuse controls, logging, and recovery procedures. Frontend role-based visibility is not authorization.
2. Choose a production Python host and managed PostgreSQL provider. Price both services, backups, bandwidth, and region before choosing a plan; these costs are **not included** in the current-site estimate.
3. Configure a stable API hostname and production settings server-side: `APP_ENV=production`, a unique high-entropy `JWT_SECRET` (at least 32 characters), `DATABASE_URL`, and `CORS_ORIGINS` containing only the production frontend origin(s). Do not use local Compose credentials or the development JWT secret.
4. Run Alembic migrations as a controlled release step using a database backup/rollback plan. Do not run schema migrations from every application worker at startup.
5. Keep database network access private where supported, enforce TLS, enable automated backups and test restoration, and avoid exposing database credentials in logs.
6. Add object storage, email, and billing secrets only when those integrations are actually implemented. Keep creator uploads private and billing prices/provider checks server-side.
7. Only then set any frontend API URL to the production HTTPS API and configure matching backend CORS origins.

## Current repository caveats

- All frontend routes were confirmed to prerender during `npm run build`; use the normal Next.js deployment integration rather than inventing a separate API/database deployment for the concept site.
- `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_URL` are in `.env.example`, but the current frontend source does not read them. Do not assume that setting a variable alone configures canonical URLs or connects the frontend to the API.
- The local `docker-compose.yml` contains development-only database credentials. It is not a production database deployment recipe.
- A production API must not use the default CORS setting (`http://localhost:3000`) or the development secret.

## References

- [Vercel pricing](https://vercel.com/pricing)
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
- [Netlify pricing and credits](https://www.netlify.com/pricing/)
- [Netlify Next.js deployment guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
- [Netlify self-serve subscription agreement](https://www.netlify.com/legal/self-serve-subscription-agreement/)
- [Verisign RDAP record for makelifeeasy.com](https://rdap.verisign.com/com/v1/domain/makelifeeasy.com)
- [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying)
