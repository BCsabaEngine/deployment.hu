# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`deployment.hu` is the Hungarian-language marketing/personal site for Balázs Csaba, a freelance product developer (tech-lead rental, platform building, custom AI solutions). It's an Astro + Tailwind site, statically generated (`output: 'static'`, no adapter). Bun 1.5 (`.bun-version`, `package.json` `engines`) installs the packages and runs Astro (`bun --bun`); there is no Node or npm in the scripts or CI.

## Commands

`bun run check` (typecheck + lint + format check) must pass before considering work done.

- There is no test suite: `check` followed by `build` is exactly what `.github/workflows/pr.yaml` runs.
- `.github/workflows/deploy.yaml` repeats those steps on every push to `main` and uploads the changed files of `dist/` over plain FTP.
- Don't add `package.json` scripts named `lint` or `astro`: `bun lint` would run the `lint` script instead of the linter, and an `astro` script calling `bun --bun astro` recurses forever.
- Type checking uses `tsconfig.check.json` (content mapper for `.astro`); it is separate because `bun lint` cannot run content mappers. It reports only this project's files (`--no-follow-imports` with a file list), since `astro-seo`'s `.astro` sources don't type check.
- `tsconfig.json` extends `astro/tsconfigs/strictest`; only `exactOptionalPropertyTypes` is off (third-party prop types don't pass it).
- `.oxlintrc.json` enables the `correctness` category plus a few picked rules; `bun fmt` formats by `.prettierrc.mjs` (`.astro` files go to the installed Prettier).

## Architecture

### Config, links and navigation

- `src/config.ts` is the source of truth for site-wide settings. Don't hardcode values elsewhere; import them from `~/config`.
- All internal links go through `src/utils/permalinks.ts`. Never build hrefs as literal strings.
- `src/navigation.ts` is the single place to add, remove or reorder header and footer links.

### Page composition: widgets

Pages are assembled from `src/components/widgets/` (built on `src/components/ui/`) inside `PageLayout.astro`; prefer existing widgets over new bespoke markup.

Before writing markup inline in a page, check whether an existing widget/ui component already covers it. If a block is reused across pages (even a small one, like a subheading or a notice box) or is a self-contained visual unit, extract it into a new component under `src/components/widgets/` or `src/components/ui/` rather than leaving it inline.

### Images

A `~/assets/images/…` path with no file fails the build. Keep source images in `src/assets/images/` at ≤ 2400 px on the long side (JPEG, ~q82): Astro resizes them per `widths`, so larger originals only bloat the repo and build time.

### Class conventions

- Colors: use the semantic tokens (`text-default`, `text-muted`, `text-heading`, `text-link`, `text-eyebrow`, `bg-page`, `bg-cream` (stays light inside `.dark`), `bg-surface`, `bg-band`, `bg-primary`/`text-on-primary`, `border-border`, `bg-placeholder`) instead of raw `gray-*`/`slate-*` palette classes with manual `dark:` pairs. The values live in `CustomStyles.astro` (`--aw-color-*`, switched under `.dark`) and are mapped in `@theme inline` in `tailwind.css`.
- Black sections use `BAND` from `~/utils/classes` (`dark bg-band …`): the nested `.dark` switches the tokens in light mode too. Yellow (`primary`) is a fill or a mark on black; never use it as text on the cream page (`text-link` is black there).
- The font is self-hosted Inter Tight (`src/assets/styles/fonts.css`); Hungarian `ő`/`ű` need the latin-ext file.
- Repeated visual units are named `@utility` classes at the bottom of `src/assets/styles/tailwind.css` (`display`, `section-title`, `eyebrow`, `card`, `card-title`, `card-link`, `field`, `arrow-dot`, `img-placeholder`, `media-frame`, `icon-badge`, `container-site`, `article-column`, `statement-title`, `accent-rule`, `link-accent`, `link-subtle`, `menu-bar`, `portrait-fade`, `prose-site`, `btn*`). Add a new one there when a class string appears in a second place. The round ↗ is `ui/ArrowDot.astro`, links that open a new tab are `ui/ExternalLink.astro`, and the company `mailto:`/`tel:` links are `ui/ContactLink.astro`.
- Scroll-in animation classes are the exception: use `REVEAL` / `REVEAL_ONCE` / `REVEAL_NO_QUEUE` from `~/utils/classes`. They must stay literal class tokens because `BasicScripts.astro` finds elements by the `intersect:` class names.

### Scripts and styling

There is no UI component library (Flowbite was removed). Interactivity is the inline scripts in `BasicScripts.astro`, `ApplyColorMode.astro` and `CookieConsent.astro`, written around Astro's `ClientRouter` view transitions (`astro:after-swap`).

### Legal pages

`src/pages/adatvedelem.mdx` (section 5) states that the site uses no analytics or third-party cookies, only `localStorage` for the theme and the cookie notice. Both legal pages take the company data from `COMPANY`. Before enabling `ANALYTICS` or adding a third-party embed, update that section and ask for the visitor's consent.

### llms.txt

`public/llms.txt` is hand-written Hungarian: update it whenever nav pages or blog posts are added, renamed or removed.

### Imports

Use `~/*` (maps to `src/*`) instead of relative `../../` imports.

## Language

All user-facing copy is Hungarian (`I18N.language: 'hu'` in `src/config.ts`). Match the existing tone/phrasing of the current pages when writing new copy.
