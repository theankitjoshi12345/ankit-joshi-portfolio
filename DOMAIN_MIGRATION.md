# Domain migration record

## Verified before changes — 2026-12-20

- Portfolio static site: `https://ankit-joshi-portfolio.onrender.com/` returns 200 and passes browser checks.
- `https://ankit-joshi.com.np/` returns Register Report's HTML, not the portfolio.
- `https://register-report.vercel.app/` and `/api/health/` return 200. The latter reports `register-report-api`. The owner confirmed this is the intended public Register Report URL.
- `https://registerreport.vercel.app/` returns Vercel 404 `DEPLOYMENT_NOT_FOUND`.
- `https://csgosh.ankit-joshi.com.np/` returns Vercel 404 `DEPLOYMENT_NOT_FOUND`.
- `https://chqs.ankit-joshi.com.np/` returns Register Report (200). This subdomain was also assigned to the Register Report project and must be removed from that project.
- `ankitjoshi.com.np` did not resolve.
- The Register Report repository's `vercel.json` routes `/api/*` to its Vercel Python function and serves the frontend from `frontend/dist`. Its documented production setup uses a same-origin API and a Vercel Marketplace database. No Render service named Register Report was found in the authenticated Render workspace. Do not change the application's backend or database as part of the portfolio migration.
- Public DNS for `ankit-joshi.com.np` uses `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. Observed resolver answers at this time: apex A `216.198.79.1`, `64.29.17.65`; www A `64.29.17.1`, `64.29.17.65`; csgosh A `216.198.79.65`, `64.29.17.65`. These are resolver results, not an authenticated export of the configured DNS records, and may vary. CAA records allow Let's Encrypt, Google, and Sectigo.
- Vercel's authenticated Register Report **Settings → Domains** lists four production assignments: `chqs.ankit-joshi.com.np`, `ankit-joshi.com.np`, `www.ankit-joshi.com.np`, and `register-report.vercel.app`. The Vercel dashboard lists a connected Neon database for this project.
- Vercel's authenticated DNS record list for `ankit-joshi.com.np` before migration is:

  | Name | Type | Value | TTL | Note |
  | --- | --- | --- | --- | --- |
  | `@` | CAA | `0 issue "pki.goog"` | 60 | |
  | `@` | CAA | `0 issue "sectigo.com"` | 60 | |
  | `@` | CAA | `0 issue "letsencrypt.org"` | 60 | |
  | `*` | ALIAS | `cname.vercel-dns-017.com.` | 60 | Vercel managed; may change |
  | `@` | ALIAS | `5217bd594736300d.vercel-dns-017.com` | 60 | Vercel managed; may change |

## Migration completed

The confirmed portfolio domain `ankit-joshi.com.np` was added to the new Render static site. Render also created `www.ankit-joshi.com.np`, configured to redirect to the apex. Both domains are **Verified** in Render. Valid HTTPS certificates are installed for both domains. The Render dashboard's exact target values for this site are:

| Hostname | Record | Value |
| --- | --- | --- |
| `www` | CNAME | `ankit-joshi-portfolio.onrender.com` |
| `@` | CNAME, if the DNS provider supports apex flattening | `ankit-joshi-portfolio.onrender.com` |
| `@` | A, if apex CNAME/ANAME/ALIAS is unsupported | `216.24.57.1` |

These values were read directly from this service's **Add Custom Domain** dialog, not inferred from another site.

Vercel project domain assignments removed: `chqs.ankit-joshi.com.np`, `ankit-joshi.com.np`, and `www.ankit-joshi.com.np`. `register-report.vercel.app` remains assigned; its frontend and `/api/health/` both return 200. `chqs` and `csgosh` return Vercel 404.

Vercel DNS records added:

| Name | Type | Value | TTL | Comment |
| --- | --- | --- | --- | --- |
| `@` | A | `216.24.57.1` | 60 | Portfolio static site on Render |
| `www` | CNAME | `ankit-joshi-portfolio.onrender.com.` | 60 | Portfolio www redirect on Render |

Vercel's automatically managed apex ALIAS changed to `cname.vercel-dns-017.com.` after disconnecting the project; the wildcard ALIAS and three CAA records were not edited. Authoritative DNS now answers `216.24.57.1` for the apex and the Render CNAME for `www`. No AAAA records were present.

## Final verification

1. `https://ankit-joshi.com.np/` returns 200 and portfolio HTML. Its Google Trust Services certificate names `ankit-joshi.com.np`.
2. `https://www.ankit-joshi.com.np/` returns 301 to the apex. Its Google Trust Services certificate names `www.ankit-joshi.com.np`.
3. Production browser checks at 390, 768, and 1440px returned 200 with the portfolio heading, default light theme, no horizontal overflow or page errors. The mobile menu works and dark theme persists after reload.
4. `https://register-report.vercel.app/` returns 200 with Register Report HTML, and `/api/health/` returns `{"status":"ok","service":"register-report-api"}`.
5. `chqs.ankit-joshi.com.np` and `csgosh.ankit-joshi.com.np` return 404 and do not serve Register Report.
6. Authoritative and public DNS resolve the apex to `216.24.57.1` and `www` to `ankit-joshi-portfolio.onrender.com.`.

Rollback: remove the newly added apex A and www CNAME records, then re-add `chqs.ankit-joshi.com.np`, `ankit-joshi.com.np`, and `www.ankit-joshi.com.np` to the Register Report project's production domains. Verify Vercel restores the apex managed ALIAS from the recorded original configuration, and verify Register Report at its existing `vercel.app` URL and at the restored personal domain.

Official instructions: [Render custom domains](https://render.com/docs/custom-domains), [Vercel project domains](https://vercel.com/docs/domains/working-with-domains/remove-a-domain), [Vercel DNS records](https://vercel.com/docs/domains/managing-dns-records).
