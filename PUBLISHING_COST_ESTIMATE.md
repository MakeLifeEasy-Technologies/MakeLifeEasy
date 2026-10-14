# MakeLifeEasy publishing cost estimate

**Prepared:** 14 October 2026
**Scope:** Move the current company/concept website away from Netlify to Cloudflare Pages Free. This is not a budget for the live marketplace or its backend.

## Recommendation

Use Cloudflare Pages Free for the static company website if removing the Netlify badge is important. The site has two informational pages and does not currently require a server or database. The deployment has not yet been created; do not change the live domain until the Cloudflare preview is built and verified.

| Item | Expected cost | Notes |
|---|---:|---|
| Cloudflare Pages Free hosting | ₹0/month | Subject to current eligibility, quotas, and provider terms; no free-plan SLA. |
| Existing `makelifeeasy.co.in` registration | Already paid | Hostinger remains the registrar; Cloudflare DNS setup does not transfer ownership. |
| Domain renewal | About ₹799/year based on the earlier Hostinger quote | Check Hostinger for current renewal price, taxes, and due date before paying. |
| Azure VM / VPS | ₹0 needed | Not necessary for this static concept website. |
| FastAPI backend and PostgreSQL | ₹0 needed now | Not currently connected to the public frontend; estimate separately when real backend features are ready. |

**Ask your mom for hosting money now: ₹0.** There should be no hosting purchase for the Cloudflare Pages Free deployment. Keep domain renewal money separate for when Hostinger shows the renewal invoice. Do not purchase an Azure VM or paid Cloudflare plan for this migration.

## Important Cloudflare/DNS detail

Cloudflare Pages supports custom domains. For the apex domain `makelifeeasy.co.in`, Cloudflare requires the domain to be a Cloudflare DNS zone. If connecting the custom domain, DNS management will need to move from Hostinger DNS to Cloudflare by changing the domain's nameservers at Hostinger. This does **not** move the domain registration. Before the change, copy existing DNS records—including any email records—and keep the current Netlify deployment available until the replacement works.

## Not included

- Implementing or hosting the Product Store TN marketplace, customer/vendor accounts, authentication, sales, checkout, or payments.
- FastAPI application hosting, PostgreSQL, backups, object storage, email delivery, or monitoring.
- Domain renewal or paid email services.
- Paid support, an SLA, or a promise that free hosting will remain available indefinitely.

The prototype and marketplace screens remain illustrative previews. Do not pay for production backend infrastructure until those features are implemented and their expected requirements are known.

## Sources

Provider terms and limits can change; verify the current details before deployment.

- [Cloudflare Pages: static Next.js deployment](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) — configure a Next.js static export and publish the `out` directory.
- [Cloudflare Pages: limits](https://developers.cloudflare.com/pages/platform/limits/) — current build and custom-domain limits.
- [Cloudflare Pages: custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) — apex custom domains require the zone to use Cloudflare nameservers.
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) — static export requirements and unsupported server features.
