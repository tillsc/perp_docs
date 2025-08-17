# perp_docs (Astro + GitHub Pages)

Statisches Doku-Repo für **docs.perp.de** auf GitHub Pages. Vollautomatischer Deploy via Actions.

## Quickstart

```bash
# 1) Repo anlegen (perp_docs) und lokal klonen
git clone git@github.com:tillsc/perp_docs.git
cd perp_docs

# 2) Dateien aus diesem Ordner hier reinkopieren (oder Zip entpacken)

# 3) Abhängigkeiten installieren
npm install

# 4) Lokal entwickeln
npm run dev   # http://localhost:4321

# 5) Pushen – die Action baut & deployed automatisch
git add .
git commit -m "Initial Astro docs site"
git push origin main
```

## GitHub Pages

- In **Settings → Pages**:
  - *Build and deployment*: **GitHub Actions** (kein Branch/Ordner-Modus).
- Custom Domain: `docs.perp.de` eintragen. GitHub richtet TLS automatisch ein.

> Die Datei `public/CNAME` stellt sicher, dass der Domain-Eintrag bei jedem Deploy erhalten bleibt.
> Die Datei `public/.nojekyll` verhindert Jekyll-Processing auf Pages.

## Astro-Konfiguration

`astro.config.mjs` setzt `site: 'https://docs.perp.de/'`. Da die Seite auf einer Root‑Domain liegt, ist **keine** `base`‑Option nötig.

## Struktur

```
src/pages/
  index.astro        # Startseite
  404.astro          # Fehlerseite
public/
  .nojekyll
  CNAME              # docs.perp.de
.github/workflows/
  deploy.yml         # Build & Deploy
```

## Nächste Schritte

- Seiten/Docs in `src/pages` hinzufügen (z. B. `installation.astro`, `bedienung/…`).
- Optional Markdown-Routing nutzen: `src/pages/installation.md` etc.
- Navigation/Layouts einführen (Astro Layouts + Partials).
- falls gewünscht: Suche (z. B. Pagefind) und Versionierung.
