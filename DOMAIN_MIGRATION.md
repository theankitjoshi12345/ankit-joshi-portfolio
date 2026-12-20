# Domain migration record

## Verified before changes — 2026-12-20

- Portfolio static site: `https://ankit-joshi-portfolio.onrender.com/` returns 200 and passes browser checks.
- `https://ankit-joshi.com.np/` returns Register Report's HTML, not the portfolio.
- `https://register-report.vercel.app/` and `/api/health/` return 200. The latter reports `register-report-api`.
- `https://registerreport.vercel.app/` returns Vercel 404 `DEPLOYMENT_NOT_FOUND`.
- `https://csgosh.ankit-joshi.com.np/` returns Vercel 404 `DEPLOYMENT_NOT_FOUND`.
- `ankitjoshi.com.np` did not resolve.
- The Register Report repository's `vercel.json` routes `/api/*` to its Vercel Python function and serves the frontend from `frontend/dist`. Its documented production setup uses a same-origin API and a Vercel Marketplace database. No Render service named Register Report was found in the authenticated Render workspace. Do not change the application's backend or database as part of the portfolio migration.
- Public DNS for `ankit-joshi.com.np` uses `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. Observed resolver answers at this time: apex A `216.198.79.1`, `64.29.17.65`; www A `64.29.17.1`, `64.29.17.65`; csgosh A `216.198.79.65`, `64.29.17.65`. These are resolver results, not an authenticated export of the configured DNS records, and may vary. CAA records allow Let's Encrypt, Google, and Sectigo.

## Before applying changes

Vercel CLI authentication has expired, and browser dashboard control was unavailable in this session. The Vercel project domain assignments and the actual DNS record configuration must be inspected and exported from the Vercel dashboard before edits. Record every existing record, redirect, and assignment for rollback. Do not change unrelated records, such as CAA, MX, or TXT.

1. In the Vercel project for Register Report, open **Settings → Domains**. Confirm which `vercel.app` alias is assigned. Resolve the mismatch between `registerreport.vercel.app` (requested) and `register-report.vercel.app` (currently working). Verify the chosen address loads the frontend and `/api/health/` before touching the personal domain.
2. In the Vercel team **Domains → ankit-joshi.com.np → DNS Records**, export or screenshot the apex, www, csgosh, and any other Register Report related records. Also record the project domain assignments and redirects. Save this with the rollback record.
3. In the new Render static site's **Settings → Custom Domains**, add `ankit-joshi.com.np`. Render may add `www` automatically. Copy the exact DNS records Render shows for this service; do not infer them from another site.
4. Remove the personal domain and its `www` alias from the Register Report project's **Settings → Domains**. Remove any verified Register Report assignment for `csgosh` and obsolete redirects. Keep the chosen `vercel.app` alias and the Vercel project itself.
5. In Vercel DNS, replace only the apex and `www` records involved in this migration with the exact values shown in Render. Remove obsolete `csgosh` records only after confirming they serve no other application. Render advises removing any AAAA records on a domain connected to Render; check for them before verification.
6. Click **Verify** for the custom domain in Render. Wait for DNS and HTTPS provisioning. Confirm the apex and www behavior, and check that `register-report.vercel.app` or the chosen replacement still serves Register Report with a healthy API. Confirm `csgosh` no longer serves or redirects to Register Report.

Rollback: restore the dashboard-exported Vercel project domain assignments and exact DNS records, then verify Register Report at its existing `vercel.app` URL and at the restored personal domain. The observed resolver IPs above are insufficient as a complete rollback record.

Official instructions: [Render custom domains](https://render.com/docs/custom-domains), [Vercel project domains](https://vercel.com/docs/domains/working-with-domains/remove-a-domain), [Vercel DNS records](https://vercel.com/docs/domains/managing-dns-records).
