# Tora

Public showcase website and hosted browser demo editor for [Tora Engine](https://github.com/moosama76/tora-engine).

## What’s Hosted Here

- **Live Showcase Playables:** Three native `tora-native` playables built directly from the engine:
  - **Traffic Tycoon** (`traffic-tycoon/play.html`, 424.2 KB standalone HTML) — 2D path-network city playable
  - **Mini Golf 3D** (`mini-golf/play.html`, 1.04 MB standalone HTML) — 3D physics miniature golf playable
  - **Tiny Harvest** (`tiny-harvest/play.html`, 401.4 KB standalone HTML) — 2D match-3 farm playable
- **Hosted Multi-Demo Editor (`editor/`):** Inspect all three demos, test portrait/landscape viewports, leave review notes, and download standalone drafts, Unity Ads (MRAID 3.0), AppLovin (MRAID 2.0), or `.tora.json` project bundles directly in the browser without a local backend.

## Updating from `tora-engine`

From the [tora-engine](https://github.com/moosama76/tora-engine) repository:

```bash
npm run build:pages-editor
npm run build:website
```

Copy `dist/pages-editor/*` into `editor/` and `dist/tora-showcase/{tiny-harvest,traffic-tycoon,mini-golf,assets/*}` into the root of this repository, update byte labels in `index.html` if sizes changed, and push `main`.

## Hosting & Verification Boundaries

GitHub Pages publishes `main` directly from the repository root (`.nojekyll`). Browser play companions wrap standalone HTML builds in an explicit mock MRAID host where Store CTA clicks display a demo notice instead of opening app stores. Official Unity Ads / AppLovin preview tools and physical-device QA remain separate acceptance gates.

Brand: **Tora**. Contact: **mohamed.osama189110@gmail.com**.
