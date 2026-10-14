# Production deployment guide

This guide describes the current Cloudflare Pages Free deployment of the MakeLifeEasy Technologies India Private Limited company/concept website. It does not launch the marketplace or deploy the FastAPI backend.

## Hosting plan

- **Frontend host:** Cloudflare Pages Free, using a static Next.js export.
- **Current public site:** [www.makelifeeasy.co.in](https://www.makelifeeasy.co.in/) redirects to [makelifeeasy.co.in](https://makelifeeasy.co.in/), which is connected to Cloudflare Pages.
- **Domain registrar:** Hostinger. Moving DNS management to Cloudflare does not transfer domain ownership or registrar.
- **Backend/database:** not needed for this concept website. The frontend does not call the FastAPI API.
- **Cost target:** ₹0 additional hosting cost on Cloudflare Pages Free, subject to current provider terms and quotas. Domain renewal is separate.

The `build:cloudflare` script enables static export only for Cloudflare builds. The regular `npm run build` remains a normal Next.js build for the existing Netlify deployment. Next.js static export does not provide server-side features such as API routes, cookies, server actions, or dynamic image optimization; these are not needed by the current preview. Do not treat the demo screens as live marketplace functionality.

## 1. Validate the static build

From the repository root:

```bash
npm ci
npm run lint
npm run build:cloudflare
```

The Cloudflare build must finish successfully and produce the `out/` directory. Open both `/` and `/ideastore` in the resulting preview and check images, navigation, the guided tour, and mobile/desktop layouts.

## 2. Deploy a Cloudflare preview

1. Sign in to a Cloudflare account controlled by the company and open **Workers & Pages**.
2. Choose **Create application → Pages → Connect to Git** and select the MakeLifeEasy GitHub repository.
3. Select the intended production branch only after confirming it contains the reviewed changes.
4. Configure the build:
   - Framework preset: **None** (or static Next.js if offered)
   - Root directory: repository root
   - Build command: `npm run build:cloudflare`
   - Build output directory: `out`
   - Node.js version: use a version supported by the installed Next.js 16 release (Node.js 20.9 or newer)
5. Deploy and use the temporary `*.pages.dev` URL to test direct loading of `/` and `/ideastore`, navigation, images, browser console, mobile, and desktop.
6. Confirm there is no Netlify badge on the Cloudflare preview. Keep the existing Netlify site unchanged until these checks pass.

Do not push unreviewed changes or change DNS as part of local build preparation. A push to the currently configured Netlify production branch may automatically deploy there; the normal Netlify build command remains unchanged by the Cloudflare-specific script.

## 3. Custom-domain setup status

The cutover was completed on 14 October 2026. Hostinger remains the registrar, while Cloudflare manages DNS using the nameservers assigned to the zone. The apex `makelifeeasy.co.in` has an active Cloudflare Pages custom-domain status and SSL. `www.makelifeeasy.co.in` resolves to the site and currently redirects to the apex, although Pages still reports its custom-domain verification as pending.

The Cloudflare Pages project is `makelifeeasy` and its fallback hostname is `makelifeeasy.pages.dev`. The old Netlify deployment is retained as a rollback fallback. Before making future DNS changes:

1. Review the existing Cloudflare DNS records before editing them. The prior Netlify website records should not be restored unless intentionally rolling back.
2. Hostinger email is configured for `info@makelifeeasy.co.in`. On 14 October 2026, Hostinger marked the MX, SPF, DKIM, and DMARC checks correct. Preserve the Hostinger mail records in Cloudflare and keep DKIM CNAMEs DNS-only. Test real inbound and outbound delivery before relying on the mailbox for business-critical messages.
3. After any website DNS changes, test both hostnames, HTTPS, the canonical redirect, `/`, and `/ideastore`.

Never delete the domain from Hostinger or cancel its registration as part of a hosting change.

## 4. Ongoing operations and rollback

- Keep the domain renewal and recovery details current in Hostinger.
- Use Cloudflare Pages deployment history to roll back a bad release.
- Review Cloudflare account usage, quotas, and current terms; free plans do not promise indefinite availability or a production SLA.
- Keep credentials and backend secrets out of frontend code and Git.
- If reverting hosting, restore the prior DNS configuration only after checking the current Cloudflare and Hostinger records. The previous Netlify deployment remains available as a fallback.

## Current product status

The published pages are concept previews. There are no connected vendor listings, user accounts, verification workflows, persistent activity, live scores, product purchases, prototype uploads, sponsor connections, or sales analytics. The current FastAPI backend and PostgreSQL database are for development and are not part of this frontend hosting move.
