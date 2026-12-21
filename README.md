# B · Editorial en movimiento

Alternative bilingual portfolio for Alejandro Muñoz de la Morena. A printer’s proof that exposes how an AI draft is corrected and verified. This branch is for comparison; **do not merge or change the live GitHub Pages site**.

## Develop

```sh
source "$HOME/.nvm/nvm.sh"
nvm use 24
npm install
npm run dev
```

There are no pre-commit hooks. Source content is in `src/data.ts`; composition and the deterministic proof are in `src/App.tsx`; the visual system is in `src/styles.css`.

```sh
npm run check
npm run build
npm run preview
```

The build prerenders both `dist/index.html` and `dist/en.html`, including the seven full case studies and all three proof versions. Native disclosure widgets remain usable without JavaScript. With JavaScript, three buttons compare proposal, correction and verification; no API, accounts, outbound messages or private system connections exist. Reduced motion removes animation and smooth scrolling.

## Isolated public comparison build

Live: https://alejandro-editorial.deed.page/ · English: https://alejandro-editorial.deed.page/en.html . The free host serves static files without login or expiry by policy, adds a small provider mark and injects Cloudflare Insights. No free uptime SLA. The application itself includes no analytics or live API calls. The deployment token is a bot secret and never appears in the site.

```sh
npm run build
node scripts/export-preview.mjs
```

Commit `preview/` to this branch. A pinned public URL has this form:

`https://raw.githack.com/AlexProGraphics/AlexProGraphics.github.io/COMMIT/preview/index.html`

The raw.githack preview was rejected for delivery because it shows an ad-bearing first-visit interstitial. `preview/` remains a versioned build archive. The primary delivery host is deed.page, not raw.githack. Source files and assets use relative paths. English is `en.html` alongside the Spanish entry.

The Pages workflow only uploads and deploys from `refs/heads/main`; a PR build does not publish. `main` and https://alexprographics.github.io/ are production, not this preview.

## Evidence and privacy

- Seven case studies keep their supplied architecture, decisions, evidence and access limitations. Test counts are review snapshots, not live metrics or model-accuracy measurements.
- Hermes Agent is attributed to Nous Research. Alejandro’s integration is private; the agenda in the proof is fictional and never sent.
- OddsLens keeps its negative benchmark; Frontera links to support, not an unverified App Store download. Internal GSSA features may require authentication.
- Only an image of this portfolio’s old homepage was extracted from the private research archive. No screenshots of other sites, private code, logs, users or health data are published.
- Bodoni Moda and Source Serif 4 are local fonts under SIL OFL. Their licenses accompany the public assets.
- Contact uses the already-public email and GitHub. Career summary and LinkedIn are explicit placeholders, never invented.

Spanish decision log and critique notes: `DECISIONES-B.md`.
