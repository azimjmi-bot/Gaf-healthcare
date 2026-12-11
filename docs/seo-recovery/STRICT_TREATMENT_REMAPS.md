# Strict treatment remaps (not deployed until approved)

Three exact permanent redirects for the `gafhealthcare.in` rebuild inventory.
Wired through the existing OpenNext + Cloudflare path: `legacy-redirects.mjs`
→ `next.config.mjs` `redirects()` → Worker runtime. Domain-level
`gafhealthcare.in` → `gaf.healthcare` is unchanged.

## Mappings

| From | To |
| --- | --- |
| `/treatments/bone-marrow-transplant` | `/treatments/bone-marrow-transplant-in-india` |
| `/treatments/prostate-cancer-treatment` | `/treatments/prostate-cancer-treatment-in-india` |
| `/treatments/rhinoplasty` | `/treatments/rhinoplasty-in-india` |

No wildcards. No fuzzy matches. The other **834** historical URLs are listed in
`unmatched-old-urls.csv` and are intentionally not redirected.

## Rollback

1. Revert the three objects from `legacy-redirects.mjs` (and their tests).
2. Redeploy with the normal Cloudflare production flow (`cf:build` +
   `cf:deploy:prod`) when you choose to roll back a live deploy.
3. Domain-level Hostinger/DNS 301 for `gafhealthcare.in` stays as-is.

Until this branch is approved and deployed, production behaviour is unchanged.

## Tests

```bash
node --test legacy-redirects.test.mjs
```
