# Sector Earth Registry — emperorofearth.com

Satirical "imperial" sovereign cadastral registry site for the Sovereign Imperial Administration of
Sector Earth — a cold, bureaucratic ledger for the preemptive registration of planetary/systemic
sovereignty and mineral extraction rights across the Sol System. Static site, no backend, no retail
monetization, deployable as-is on GitHub Pages.

## Structure

- `index.html` — the whole site (masthead, Imperial Charter, Cadastral Ledger, Edicts Ledger, Concession Protocol, legal notice)
- `css/style.css` — imperial/terminal visual theme
- `js/main.js` — loads `records.json` and powers the two ledger lookups (cadastral + edicts)
- `records.json` — the public registry data, split into two ledgers: `cadastral` (systemic sovereignty / mineral rights) and `edicts` (decrees, licenses, violation notices)
- `CNAME` — custom domain for GitHub Pages (`emperorofearth.com`)

## Editing the registry

Add, edit, or remove entries directly in `records.json`, under either the `cadastral` or `edicts` array. Each record:

```json
{
  "id": "SE-CAD-XXXX or EOE-2026-XXXX",
  "subject": "…",
  "classification": "…",
  "status": "ACTIVE | ISSUED | LICENSED EX-OFFICIO | REGULATED / PARTIALLY LICENSED | UNALLOCATED / CONCESSION REQUIRED | OPEN FOR DEEP-SPACE CONCESSION INQUIRIES | ACTIVE / RESTRICTED TRANSIT | IN VIOLATION / ACTIVE BILLING",
  "dateIssued": "YYYY-MM-DD",
  "summary": "…",
  "notes": "…",
  "invoice": { "number": "…", "amount": 0, "currency": "Imperial Credits", "frequency": "WEEKLY", "status": "OUTSTANDING" }
}
```

`invoice` is optional — only used for billing-type violation records. The status string drives the
card's color coding in `js/main.js` (`statusClass()`), matched by keyword, so keep new statuses
consistent with the existing vocabulary above or extend that function.

## Local preview

Just open `index.html` in a browser, or serve the folder with any static file server
(the registry search uses `fetch()`, which needs `http://` rather than `file://` in some browsers):

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this folder to the `main` branch of the repository.
2. In the repo's Settings → Pages, set the source to the `main` branch, root folder.
3. DNS for `emperorofearth.com` should point to GitHub Pages (the `CNAME` file here handles the GitHub side).

## Status

Everything here is satire / an art project. The constitutional notice in the footer and the top
notice strip exist to make that explicit.
