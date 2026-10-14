# Production deployment guide

This guide deploys the current MakeLifeEasy Technologies India Private Limited company/concept website to Cloudflare Pages Free. It does not launch the marketplace or deploy the FastAPI backend. The current live site remains on Netlify until a Cloudflare preview and the custom domain have both been tested.

## Hosting plan

- **Frontend host:** Cloudflare Pages Free, using a static Next.js export.
- **Current public site:** [www.makelifeeasy.co.in](https://www.makelifeeasy.co.in/) remains live on Netlify while migration is prepared.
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

## 3. Connect `makelifeeasy.co.in` after preview approval

Cloudflare Pages requires the apex domain to be a Cloudflare zone. To use both `makelifeeasy.co.in` and `www.makelifeeasy.co.in`, the domain's DNS nameservers will need to be changed from Hostinger to the exact Cloudflare nameservers shown for the zone. This changes DNS management, not domain registration or ownership.

Before changing nameservers:

1. In Cloudflare Pages, add both the apex and `www` hostnames to the project's **Custom domains**.
2. Copy any required non-website DNS records from Hostinger into the Cloudflare zone, especially email-related MX, SPF, DKIM, and verification records. Do not keep the old Netlify apex A record or `www` CNAME as the website records.
3. Confirm Cloudflare displays the exact assigned nameservers and that the zone is ready.
4. Change nameservers in Hostinger to those assigned by Cloudflare. Do not copy nameservers from an example or another account.
5. Once Cloudflare DNS is active, follow the Pages custom-domain instructions to add the exact website DNS records it provides for the apex and `www`. Do not guess or reuse Netlify records.
6. Wait for Cloudflare to issue HTTPS. Test both hostnames and the chosen canonical redirect over HTTPS.
7. Keep the Netlify deployment available until DNS has propagated and the Cloudflare site is verified from a private browser session and a phone.

If DNS records, email routing, or Cloudflare activation are uncertain, stop before changing nameservers and ask for help. Never delete the domain from Hostinger or cancel its registration.

## 4. Ongoing operations and rollback

- Keep the domain renewal and recovery details current in Hostinger.
- Use Cloudflare Pages deployment history to roll back a bad release.
- Review Cloudflare account usage, quotas, and current terms; free plans do not promise indefinite availability or a production SLA.
- Keep credentials and backend secrets out of frontend code and Git.
- If reverting hosting, restore the prior DNS configuration only after checking the current Cloudflare and Hostinger records. The previous Netlify deployment remains available during the migration window.

## Current product status

The published pages are concept previews. There are no connected vendor listings, user accounts, verification workflows, persistent activity, live scores, product purchases, prototype uploads, sponsor connections, or sales analytics. The current FastAPI backend and PostgreSQL database are for development and are not part of this frontend hosting move.
