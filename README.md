# Jose Adrian Buctuanon — Portfolio 2026

Personal portfolio for **Jose Adrian Buctuanon** (JAB/), a senior full-stack engineer based in the Philippines.

Built from [jose-codegourmet/fe-template](https://github.com/jose-codegourmet/fe-template) (Next.js 16, React 19, Tailwind 4, pnpm workspaces).

## Docs

- [`docs/website-direction.md`](./docs/website-direction.md) — experience principles
- [`docs/pages.md`](./docs/pages.md) — sitemap and page specs
- [`docs/branding.md`](./docs/branding.md) — visual system and voice
- [`docs/images-to-generate.md`](./docs/images-to-generate.md) — brand image prompts

## Develop

```bash
nvm use   # Node 24
pnpm install
pnpm --filter web dev
```

## Validate

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Homepage |
| `/work` | Project archive |
| `/work/[slug]` | Case study |
| `/capabilities` | Services / capabilities |
| `/about` | About |
| `/inquire` | Contact / inquiry |

## Notes

- Theme preference: Light / Dark / Auto (`localStorage: jab-theme`)
- Project card/list view: `localStorage: jab-project-view`
- Inquiry form is UI-only for now — wire to `jose@codegourmet.io` before launch
- Client media lives under `clients/`; selected assets are copied to `apps/web/public/images/projects/`
