# Tora Website

Public product website, interactive showcase demos, and hosted browser editor for [Tora Engine](https://github.com/moosama76/tora-engine).

## What’s Hosted Here

- **Modern Product Homepage (`index.html`, `style.css`, `script.js`):** Blueprint-styled developer landing page matching Tora Studio UI, with interactive MCP quickstart tabs (Claude Code, Cursor/Gemini, Codex, Local Studio), live playable cards, honest Unity Ads + AppLovin export matrix, and licensing/production sprint options.
- **3 Live Showcase Playables:**
  - **Traffic Tycoon** (`traffic-tycoon/play.html`, 424.2 KB standalone HTML) — 2D path-economy playable
  - **Mini Golf 3D** (`mini-golf/play.html`, 1.04 MB standalone HTML) — 3D WebGL2 physics playable
  - **Tiny Harvest** (`tiny-harvest/play.html`, 401.4 KB standalone HTML) — 2D match-3 playable
- **Hosted Multi-Demo Editor (`editor/`):** Inspect all three demos, switch portrait/landscape viewports, leave review notes, and download standalone drafts, Unity Ads (MRAID 3.0), AppLovin (MRAID 2.0), or `.tora.json` bundles directly in the browser.

## Updating from `tora-engine`

From the [tora-engine](https://github.com/moosama76/tora-engine) repository:

```bash
npm run build:pages-editor
npm run build:website
```

Copy `dist/pages-editor/*` into `editor/` and `dist/tora-showcase/{tiny-harvest,traffic-tycoon,mini-golf,assets/*}` into the root of this repository, then push `main`.

Brand: **Tora Playables**. Contact: **mohamed.osama189110@gmail.com**.
