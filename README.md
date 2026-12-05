# Tora Website

Public product website, interactive showcase demos, and hosted browser editor for [Tora](https://github.com/moosama76/tora-app).

## What’s Hosted Here

- **Product Homepage (`index.html`, `style.css`, `script.js`):** Blueprint-styled developer landing page matching Tora Studio UI, with interactive MCP quickstart tabs (Visual Studio, Gemini, Codex, Claude, Claude Desktop), live playable cards, Tora vs. Direct LLM comparison, 7 free ad-network export cards, and GitHub Sponsors tiers.
- **4 Live Showcase Playables:**
  - **Tiny Harvest** (`tiny-harvest/play.html`, 465.8 KB standalone HTML) — 2D match-3 playable
  - **Sky Blaster 3D** (`sky-blaster/play.html`, 1.28 MB standalone HTML) — 3D WebGL2 FPS playable
  - **Mini Golf 3D** (`mini-golf/play.html`, 1.18 MB standalone HTML) — 3D WebGL2 physics playable
  - **Traffic Tycoon** (`traffic-tycoon/play.html`, 482.3 KB standalone HTML) — 2D path-economy playable
- **Hosted Multi-Demo Editor (`editor/`):** Inspect all four demos, switch device sizes and portrait/landscape orientations, test Quick Edit and localized/A/B variants client-side, and export standalone drafts, all 7 free ad-network packages (Unity Ads, AppLovin, Meta, Google Ads, ironSource / LevelPlay, Mintegral, TikTok), or `.tora.json` bundles directly in the browser.

## Updating from `tora-app`

From the [tora-app](https://github.com/moosama76/tora-app) repository:

```bash
npm run build:website
```

Copy `dist/website/*` into the root of this repository, then push `main`.

Brand: **Tora Playables**. Sponsor: [GitHub Sponsors](https://github.com/sponsors/moosama76).
