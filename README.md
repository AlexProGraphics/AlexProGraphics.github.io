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

```sh
npm run build
node scripts/export-preview.mjs
```

Commit `preview/` to this branch. A pinned public URL has this form:

`https://raw.githack.com/AlexProGraphics/AlexProGraphics.github.io/COMMIT/preview/index.html`

For the permanently cached CDN form use `rawcdn.githack.com` with the exact commit. Read [the service documentation](https://raw.githack.com/): a first-time browser visitor must confirm the repository in an external-content notice. This service is free and independent of this session, but has no uptime SLA. No hosting credentials, separate repository, Pages deployment or paid account is needed. Source files and assets use relative paths. English is `en.html` alongside the Spanish entry.

The Pages workflow only uploads and deploys from `refs/heads/main`; a PR build does not publish. `main` and https://alexprographics.github.io/ are production, not this preview.

## Evidence and privacy

- Seven case studies keep their supplied architecture, decisions, evidence and access limitations. Test counts are review snapshots, not live metrics or model-accuracy measurements.
- Hermes Agent is attributed to Nous Research. Alejandro’s integration is private; the agenda in the proof is fictional and never sent.
- OddsLens keeps its negative benchmark; Frontera links to support, not an unverified App Store download. Internal GSSA features may require authentication.
- Only an image of this portfolio’s old homepage was extracted from the private research archive. No screenshots of other sites, private code, logs, users or health data are published.
- Bodoni Moda and Source Serif 4 are local fonts under SIL OFL. Their licenses accompany the public assets.
- Contact uses the already-public email and GitHub. Career summary and LinkedIn are explicit placeholders, never invented.

Spanish decision log and critique notes: `DECISIONES-B.md`.
