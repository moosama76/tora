# Tora Website

Public product website, interactive showcase demos, and hosted browser editor for [Tora Engine](https://github.com/moosama76/tora-engine).

## What’s Hosted Here

- **Product Homepage (`index.html`, `style.css`, `script.js`):** Blueprint-styled developer landing page matching Tora Studio UI, with interactive MCP quickstart tabs (Claude Code, Cursor/Gemini, Codex, Local Studio), live playable cards, Tora vs. Direct LLM comparison, 7 free ad-network export cards, and GitHub Sponsors tiers.
- **3 Live Showcase Playables:**
  - **Traffic Tycoon** (`traffic-tycoon/play.html`, 479.1 KB standalone HTML) — 2D path-economy playable
  - **Mini Golf 3D** (`mini-golf/play.html`, 1.12 MB standalone HTML) — 3D WebGL2 physics playable
  - **Tiny Harvest** (`tiny-harvest/play.html`, 462.5 KB standalone HTML) — 2D match-3 playable
- **Hosted Multi-Demo Editor (`editor/`):** Inspect all three demos, switch portrait/landscape viewports, leave review notes, and export standalone drafts, all 7 free ad-network packages (Unity Ads, AppLovin, Meta, Google Ads, ironSource / LevelPlay, Mintegral, TikTok), or `.tora.json` bundles directly in the browser.

## Updating from `tora-engine`

From the [tora-engine](https://github.com/moosama76/tora-engine) repository:

```bash
npm run build:website
```

Copy `dist/website/*` into the root of this repository, then push `main`.

Brand: **Tora Playables**. Sponsor: [GitHub Sponsors](https://github.com/sponsors/moosama76).
