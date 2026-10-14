# MakeLifeEasy publishing cost estimate

**Prepared:** 14 October 2026
**Scope:** Move the current company/concept website away from Netlify to Cloudflare Pages Free. This is not a budget for the live marketplace or its backend.

## Recommendation

Use Cloudflare Pages Free for the static company website. The site has two informational pages and does not currently require a server or database. The site is deployed to Cloudflare Pages and the custom domain is connected; no hosting purchase was needed for the cutover.

| Item | Expected cost | Notes |
|---|---:|---|
| Cloudflare Pages Free hosting | ₹0/month | Subject to current eligibility, quotas, and provider terms; no free-plan SLA. |
| Existing `makelifeeasy.co.in` registration | Already paid | Hostinger remains the registrar; Cloudflare DNS setup does not transfer ownership. |
| Domain renewal | About ₹799/year based on the earlier Hostinger quote | Check Hostinger for current renewal price, taxes, and due date before paying. |
| Hostinger Starter Business Email | ₹1,642.56 paid upfront for 1 mailbox / 48 months | Purchased and active through 14 October 2030. Hostinger shows auto-renewal On and a ₹5,100 UPI autopay mandate; the quoted renewal was ₹69/month on a 48-month term. Confirm the renewal invoice and mandate before renewal. |
| Azure VM / VPS | ₹0 needed | Not necessary for this static concept website. |
| FastAPI backend and PostgreSQL | ₹0 needed now | Not currently connected to the public frontend; estimate separately when real backend features are ready. |

**Website hosting to budget now: ₹0.** The email purchase of ₹1,642.56 has already been paid. There should be no separate hosting purchase for the Cloudflare Pages Free deployment. Keep domain renewal money separate for when Hostinger shows the renewal invoice. Do not purchase an Azure VM or paid Cloudflare plan for this migration.

## Important Cloudflare/DNS detail

The domain is registered at Hostinger and its DNS is managed at Cloudflare. This does **not** move domain registration. The apex hostname is active on Pages with SSL. `www` resolves to the site and currently redirects to the apex, although Pages still reports its custom-domain verification as pending. The `info@makelifeeasy.co.in` mailbox is active, and Hostinger marked its MX, SPF, DKIM, and DMARC checks correct on 14 October 2026. DNS verification does not replace a real send-and-receive test. The old Netlify deployment remains available as a rollback fallback.

## Not included

- Implementing or hosting the Product Store TN marketplace, customer/vendor accounts, authentication, sales, checkout, or payments.
- FastAPI application hosting, PostgreSQL, backups, object storage, email delivery, or monitoring.
- Future domain renewal or email renewal charges.
- Paid support, an SLA, or a promise that free hosting will remain available indefinitely.

The prototype and marketplace screens remain illustrative previews. Do not pay for production backend infrastructure until those features are implemented and their expected requirements are known.

## Sources

Provider terms and limits can change; verify the current details before deployment.

- [Cloudflare Pages: static Next.js deployment](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) — configure a Next.js static export and publish the `out` directory.
- [Cloudflare Pages: limits](https://developers.cloudflare.com/pages/platform/limits/) — current build and custom-domain limits.
- [Cloudflare Pages: custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) — apex custom domains require the zone to use Cloudflare nameservers.
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) — static export requirements and unsupported server features.
