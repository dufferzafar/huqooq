# huqooq.in

Website of The Huqooq Project (हुक़ूक़), an initiative of the General Shah Nawaz Memorial Foundation.

Built with [Astro](https://astro.build). The `master` branch holds the source; the built site lives on the `gh-pages` branch, checked out next to this repo as `../huqooq-pages`.

```sh
pnpm install
just dev      # local server
just deploy   # build, copy dist/ to ../huqooq-pages, commit and push gh-pages
```

## Where things are

- `src/content/notes/` — Notes, one Markdown file each. Copy `_template.md` to start one; files starting with `_` aren't published, and `draft: true` notes only show in `just dev`.
- `src/data/work.ts` — the "What we're working on" entries and their status stamps.
- `src/site.ts` — email, GSMF details (add the registration number here) and links.
- `src/components/KoelDefs.astro` — the koel, its props and the logo, as SVG symbols.
- `public/logo.svg`, `public/favicon.svg` — standalone logo files.
- `design/` — design explorations that led to the current look.
