# Alejandro Muñoz de la Morena · Portfolio

An OLED-dark, bilingual command desk for a Forward Deployed Engineer. Built with Vite, React, TypeScript, Tailwind CSS v4 and Framer Motion. No backend, analytics, external fonts, API keys or runtime services.

## AI Deployment Strategist · Forward Deployed Engineer (FDE) · Applied AI

[English deployment profile](https://alexprographics.github.io/deployment-strategist/) · [GitHub](https://github.com/AlexProGraphics) · [LinkedIn](https://www.linkedin.com/in/alejandro-mu%C3%B1oz-de-la-morena-000b83177)

Alejandro Muñoz de la Morena · Madrid, Spain · English C1 · Analyst, AI & Technology Strategy at Accenture since March 2024.

- Production rollout of coding agents (Devin and Windsurf) from 200 to 35,000+ engineers across 20 entities at a global bank.
- Contributed to the Global AI-SDLC Standard, embedding AI natively in CI/CD at every phase of the software development lifecycle.
- EUR 40M agentic AI platform in production with value-measurement frameworks.
- LLM agents in production at an energy utility for document search, approval automation, and information extraction.

**Focus:** Production integration, governance, evaluation and KPIs, executive adoption, and sovereign AI with open-weight models.

**Education:** Telecommunications Engineering (UPM) and Master in Tech Strategy, AI & Cloud (ISDI Business School).

## Develop

```sh
nvm use
npm ci
npm run dev
```

Node 24 is pinned in `.nvmrc`. Open the localhost URL printed by Vite.

```sh
npm run check
npm run build
npm run preview
```

`dist/` is the production output. The build includes TypeScript's strict checks. Dependencies are pinned by `package-lock.json`. There are no pre-commit hooks.

## Publish to GitHub Pages

1. Use the repository `AlexProGraphics/AlexProGraphics.github.io` with `main` as the default branch.
2. In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
3. Merge the portfolio PR into `main`. `.github/workflows/deploy.yml` builds and deploys `dist/` using the Pages environment. Pull requests only build; they never deploy.
4. Confirm the Pages deployment at `https://alexprographics.github.io/` before sharing it.

Vite builds both the portfolio and `/deployment-strategist/` as standalone HTML entry points with relative asset paths. No SPA route rewrites are needed. The canonical URLs, sitemap and Open Graph image use the production hostname. The 1200×630 PNG at `public/og-image.png` is suitable for LinkedIn. After publishing, request a fresh scrape with LinkedIn's Post Inspector if an old preview is cached.

## Content and interaction

- `src/data.ts`: projects, verified evidence, architecture, engineering decisions and ES/EN copy.
- `src/App.tsx`: layout, project filters, modal case studies and command palette.
- `src/ForecastCanvas.tsx`: original Canvas 2D probabilistic visualization. **Synthetic illustration, not live market data or measured model performance.** Cursor position changes the crosshair and uncertainty band; the range slider changes its spread.
- `src/styles.css`: visual tokens and responsive layouts.

Spanish is the default language; the ES/EN toggle persists locally, and `?lang=en` or `?lang=es` overrides the saved preference. `⌘K` / `Ctrl+K` opens accent-insensitive command search; arrows and Enter select; Escape closes. Case studies use native modal dialogs with explicit focus containment and restoration. Reduced-motion preferences skip scroll fades and keep the chart static (without a pause control). Pausing preserves the exact animation frame. Canvas rendering is DPR-capped at 2, responds to DPR changes, and suspends its animation loop offscreen or in hidden tabs. Explore illustrative P10/P50/P90 values with a mouse, horizontal touch drag, or the arrow/Home/End keys. Mobile has 44px controls and the same case-study content.

### Evidence and privacy

Project figures are a snapshot of the supplied repository review, not live metrics. CI coverage thresholds are distinguished from measured coverage. OddsLens explicitly reports its negative result. Frontera is not advertised as available on the App Store. All code repositories are currently private; cards open public case-study content rather than 404 repository URLs. Frontera links to its support website and GSSA 151 to its public product (internal features may require authentication). Card diagrams are conceptual, not product screenshots or actual ledger records. No personal user data is included.

Contact uses the supplied email `amdelamorena@gmail.com` and the verified GitHub profile. No LinkedIn address is invented. The Open Graph image is a committed static asset; the normal Node build does not require Python or an image service.
