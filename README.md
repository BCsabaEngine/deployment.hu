# deployment.hu

Astro + Tailwind marketing site for [deployment.hu](https://deployment.hu) — the Hungarian-language site for Balázs Csaba, a freelance product developer offering tech-lead rental, platform building, and custom AI solutions.

## About

deployment.hu presents services, background, and a blog for prospective clients looking for hands-on technical leadership, product/platform development, or AI-driven solutions. The site is statically generated and built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Development

Requires [Bun](https://bun.com) 1.5 (`.bun-version`).

```bash
bun install
bun run dev       # start local dev server (http://localhost:4321)
bun run build     # build for production (static output in dist/)
bun run preview   # preview the production build
bun run check     # type check + lint + format check (CI runs this and the build on pull requests)
bun run fix       # lint fix + format
```

## Structure

- `src/pages/` — pages (`.astro`, plus Markdown for the legal pages `aszf.md` and `adatvedelem.md`)
- `src/components/widgets/` and `src/components/ui/` — page building blocks
- `src/config.ts` — site-wide settings; `src/navigation.ts` — header/footer links
- `src/data/post/` — blog posts (Astro Content Collections)
- `public/` — `robots.txt`, `_headers`, `llms.txt`

All user-facing copy is Hungarian.

The contact form posts to `public/contact.php`, which emails the message with PHP's `mail()`. It needs a PHP host (upload `dist/`), holds no credentials, and does not run under `bun run dev` or `preview`.

## Not finished yet

- The blog posts in `src/data/post/` still have `TODO` placeholders for their lead and body.

## License

Private, all rights reserved.
