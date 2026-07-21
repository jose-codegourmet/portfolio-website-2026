# Template structure

Source: [jose-codegourmet/fe-template](https://github.com/jose-codegourmet/fe-template)

## Monorepo layout

```text
fe-template/
├── apps/web/                    # Next.js App Router app
│   ├── public/images/           # Brand + marketing assets
│   ├── src/app/                 # Routes (thin page.tsx composers)
│   ├── src/components/          # shadcn-style UI primitives
│   ├── src/constants/           # routes, seo, navigation, demo-content
│   ├── src/modules/layout/      # header, footer, sidebar
│   ├── src/sections/            # Page sections by domain
│   └── src/store/               # Redux Toolkit
├── packages/config/             # Shared config package
├── docs/
│   ├── template/                # Human docs (PAGES, COMPONENTS, HOOKS)
│   ├── llm/                     # Agent CONTEXT / PATTERNS / PROMPTS
│   └── about-example-site/      # PawPair brand + image guide (replace)
├── scripts/cleanup-unused.py    # Prune unused component folders
├── fe-template-builder/         # This agent skill
└── .github/workflows/ci.yml
```

## Default routes

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/contact` | Contact |
| `/pricing` | Pricing |
| `/blog`, `/blog/grid`, `/blog/[slug]` | Blog |
| `/otp` | OTP demo |
| `/showcase` | Component / section showcase |
| `not-found` | Branded 404 |

## Customization hotspots

| Concern | Path |
| --- | --- |
| SEO / metadata | `apps/web/src/constants/seo.ts`, `apps/web/src/app/layout.tsx` |
| Routes | `apps/web/src/constants/routes.ts` |
| Navigation | `apps/web/src/constants/navigation.ts` |
| Demo copy | `apps/web/src/constants/demo-content.ts` |
| Sections | `apps/web/src/sections/**` |
| Header / footer | `apps/web/src/modules/layout/**` |
| Brand images | `apps/web/public/images/brand/` |
| Example brand docs | `docs/about-example-site/` |

## Package manager & Node

- **Node.js 24** — `.nvmrc`
- **pnpm** — root `packageManager` + `pnpm-lock.yaml`

## Validation commands

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm build-storybook
```

## Page composition rule

`apps/web/src/app/**/page.tsx` should only import and compose section components. Put content and UI in `apps/web/src/sections/`.
