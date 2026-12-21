# AGENTS.md

Single-page, bilingual (EN/FA) cinematic birthday site. All app code lives in `birthday-site/`; root has no git repo, tests, linter, or typechecker.

## Structure

- `birthday-site/index.html` — page markup; loads `./src/main.js`.
- `birthday-site/src/main.js` — imports `main.css`, then `../app.js`.
- `birthday-site/src/main.css` — Tailwind v4 entry; imports `../styles.css` and maps CSS vars (`--bg`, `--ink`, `--accent`, …) to Tailwind tokens via `@theme inline`.
- `birthday-site/styles.css` — hand-written theme/animation stylesheet; owns all design tokens (`[data-theme="dark|light|autumn"]`, `[dir="ltr|rtl"]`).
- `birthday-site/app.js` — entire app logic (monolith, side-effect driven, no exports). Top-of-file config blocks are meant to be edited: `I18N`, `TRACKS`, `LETTER`, `INTRO`, `GIFT`.
- `birthday-site/public/audio/` — static audio served/copied as `audio/track-*.wav`.
- `scripts/gen_audio.py` — regenerates the placeholder tracks into `birthday-site/public/audio/` using a project-relative path.
- `tool-results/` and `server.log` — scratch/debug artifacts; ignore them.

## Commands

Run from `birthday-site/` (`npm install` first if `node_modules/` is missing):

- `npm run dev` — Vite dev server on port 3000 (host `true`).
- `npm run build` — production build to `dist/`. This is the only available check; run it after changes.
- `npm run preview` — serve `dist/`.

## Gotchas

- `index.html` loads only `src/main.js`; scripts are ESM despite `"type": "commonjs"` in `package.json` and the ESM `vite.config.mjs`.
- `vite.config.mjs` is tuned for a tunneled/proxied deployment (`allowedHosts`, HMR on 443/`wss`) and sets `base: './'`. Keep asset paths relative so `dist/` opens from any path.
- Audio files must live in `public/audio/` to match `TRACKS[].src` values (`audio/track-01.wav`, no leading slash) in both dev and build. Adding tracks also requires a matching `{en, fa}` title/artist entry.
- All visible strings are bilingual. Add/change text in both `I18N.en`/`I18N.fa`, `LETTER.content`, `TRACKS`, or `data-i18n` elements in `index.html` together. Persian digits use `FA_DIGITS`; RTL styling keys off `[dir="rtl"]` / `rtl:` variants.
- User preferences persist in `localStorage` key `asay-prefs` (lang/theme/typeSound). The intro plays once per browser session via `sessionStorage` key `asay-intro-session`; remove it to replay the intro (`window.AStoryIntro.replay()` also exists).
- The countdown targets Jalali 1 Dey in `Asia/Tehran`, not a Georgian date; `GIFT.number`/`GIFT.message` hold birthday-reveal content.
- Placeholder media (audio, portrait) is intentionally royalty-free/generated; don't add copyrighted assets.
