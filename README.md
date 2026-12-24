<div align="center">

[![landing][banner]][homepage]

</div>

Public marketing site for **MyPreflight** — the electronic flight board for flight simulation.

Static [Astro](https://astro.build) site, no UI framework, no server runtime: the marketing page,
the [Transponder](https://mypreflight.io/transponder/) download page, the legal pages and three
changelogs, one each for the [Tracker app](https://mypreflight.io/changelog/app/), the
[Maps app](https://mypreflight.io/changelog/maps/) and the
[Transponder](https://mypreflight.io/changelog/transponder/). How to add a changelog entry is in
`AGENTS.md`, under "Changelog".

## Commands

| Command               | Action                                  |
| :-------------------- | :-------------------------------------- |
| `npm install`         | Install dependencies                    |
| `npm run dev`         | Dev server at `http://localhost:4321`   |
| `npm run build`       | Static build to `./dist`                |
| `npm run preview`     | Preview the production build            |
| `npm run lint`        | Biome check — linter + formatter (CI)   |
| `npm run lint:fix`    | Biome auto-fix                          |
| `npm run astro check` | Astro + TypeScript diagnostics (CI)     |
| `npm run typecheck`   | `tsc --noEmit`                          |

Node 26 (see `.nvmrc`).

## Project structure

```text
/
├── public/            static assets served as-is (favicons, robots.txt)
├── src/
│   ├── components/    Mark, Navbar
│   ├── content/
│   │   └── changelog/ app/, maps/ and transponder/, one folder per entry: index.md and its screenshots
│   ├── data/          the Transponder dashboard frame the /transponder page draws
│   ├── layouts/       page shell — head, theme bootstrap, nav
│   ├── pages/         file-based routes
│   ├── styles/        global.css — Tailwind v4 entry and design tokens
│   ├── constants.ts   site origin, app URL, Discord invite
│   └── content.config.ts  the changelog entry schema, one collection per changelog
└── astro.config.mjs
```

## CI/CD

- **Pull request** (`.github/workflows/integrate.yml`) — runs `lint`, `astro check` and `build`.
- **Pull request** (`.github/workflows/version.yml`) — checks the title is a Conventional Commit and
  sets `version` in `package.json` from it.
- **Push to `main`** (`.github/workflows/deploy.yml`) — builds and deploys to GitHub Pages, then
  tags the commit with `package.json`'s `version` and creates a GitHub release.

Title every PR as a [Conventional Commit](https://www.conventionalcommits.org/en/v1.0.0/) and leave
`version` alone: `feat` raises the minor version, a `!` before the colon the major version, and every
other type the patch version.

## Deployment

GitHub Pages via GitHub Actions. In **Settings → Pages**, set the source to "GitHub Actions".

`mypreflight.io` is served by this repository. The custom domain is set in **Settings → Pages**
rather than through a `public/CNAME` file, which is why none is committed. `site` in
`astro.config.mjs` points at that domain, so canonical, sitemap and Open Graph URLs are absolute
and correct.

`APP_URL` in `src/constants.ts` points at `https://app.mypreflight.io`, which is the app.

After each deploy, `announce.yml` posts new announcements from `discord/` to the Discord releases
channel through the webhook in the `DISCORD_RELEASES_WEBHOOK_URL` secret of the `discord`
environment, which only `main` can use. AGENTS.md, "Discord announcements", has the details.

GitHub Pages serves every asset with `Cache-Control: max-age=600` and does not allow custom
headers. That is the one cost of self-hosting the font (see "Fonts"): repeat visitors revalidate it
every ten minutes, though the response is a 304 on an already-open connection and `font-display:
swap` paints text immediately regardless. Putting a CDN in front of the domain would allow a long
immutable cache instead.

[banner]: .github/image/banner.png
[homepage]: https://mypreflight.io
