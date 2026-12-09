# Sector Earth Registry — emperorofearth.com

Satirical "imperial" archive site for the Sovereign Imperial Administration of Sector Earth.
Static site, no backend, deployable as-is on GitHub Pages.

## Structure

- `index.html` — the whole site (masthead, Trans-Plutonian Station, Archival Ledger, Citizen Registry, legal notice)
- `css/style.css` — imperial/terminal visual theme
- `js/main.js` — loads `records.json` and powers the serial-number / keyword search
- `records.json` — the public registry data (edicts, licenses, violation notices)
- `CNAME` — custom domain for GitHub Pages (`emperorofearth.com`)

## Editing the registry

Add, edit, or remove entries directly in `records.json`. Each record:

```json
{
  "id": "EOE-2026-XXXX",
  "subject": "…",
  "classification": "…",
  "status": "ACTIVE | ISSUED | LICENSED (EX-OFFICIO) | IN VIOLATION / ACTIVE BILLING",
  "dateIssued": "YYYY-MM-DD",
  "summary": "…",
  "notes": "…",
  "invoice": { "number": "…", "amount": 0, "currency": "Imperial Credits", "frequency": "WEEKLY", "status": "OUTSTANDING" }
}
```

`invoice` is optional — only used for billing-type violation records.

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
