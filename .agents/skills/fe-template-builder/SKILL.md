---
name: fe-template-builder
description: >-
  Creates and customizes a production-ready marketing, landing, portfolio, or
  product website using the jose-codegourmet/fe-template GitHub template
  (Next.js 16, React 19, Tailwind 4, shadcn/ui, pnpm workspaces). Use when the
  user asks to start a new website from this template, personalize branding and
  content, add pages or sections, prune unused components, configure
  integrations, or prepare the project for deployment.
license: MIT
compatibility: Requires Git, Node.js 24 (see .nvmrc), pnpm, and internet access to GitHub.
metadata:
  author: Jose Adrian Buctuanon
  version: "1.0.0"
  template-repository: "https://github.com/jose-codegourmet/fe-template"
---

# FE Template Builder

Create a new website from **jose-codegourmet/fe-template** and customize it around the user's business, portfolio, product, or campaign.

The template ships with a fictional **PawPair** example brand. Replace that brand — do not leave PawPair copy, logos, or demo content in the finished site unless the user wants to keep it.

## Template source

```text
https://github.com/jose-codegourmet/fe-template
```

Do not modify the original template repository unless the user explicitly asks to contribute changes back to it.

For layout details, read [references/template-structure.md](references/template-structure.md) after cloning.

## Required inputs

Before making major changes, determine:

- Project or business name
- Type of website (marketing, landing, portfolio, product)
- Target audience
- Primary call to action
- Required pages
- Brand colors and typography
- Available logos and images
- Deployment preference
- Whether the user wants a local project only or a new GitHub repository

Use reasonable placeholders when non-critical details are unavailable. Prefer gathering a brief like [assets/example-brief.md](assets/example-brief.md).

## Workflow

### 1. Inspect the environment

Confirm Git and Node.js are available. Prefer **Node.js 24** (pinned in the template `.nvmrc`).

This template uses **pnpm** (`pnpm-lock.yaml` + `packageManager` in root `package.json`). Do not switch package managers without a clear reason.

### 2. Create the project

For deterministic local creation, run (from this skill folder):

```bash
./scripts/create-project.sh PROJECT_NAME
```

Or clone manually:

```bash
git clone --depth 1 \
  https://github.com/jose-codegourmet/fe-template.git \
  PROJECT_NAME

rm -rf PROJECT_NAME/.git
git -C PROJECT_NAME init
```

Only create a remote GitHub repository or push commits when the user explicitly requests it.

### 3. Review the template

Before editing:

1. Read root `README.md` and `docs/template/README.md`
2. Read `docs/llm/CONTEXT.md` and `docs/llm/PATTERNS.md` for stack conventions
3. Inspect root and `apps/web/package.json`
4. Review routes in `apps/web/src/app/` and the map in `docs/template/PAGES.md`
5. Locate branding/content under `docs/about-example-site/` and images under `apps/web/public/images/`
6. Locate SEO/nav/demo content in `apps/web/src/constants/`
7. Locate layout chrome in `apps/web/src/modules/layout/`
8. Locate page sections in `apps/web/src/sections/`
9. Run `pnpm install` then existing validation commands

Preserve the monorepo architecture (`apps/web`, `packages/*`, section-based pages) unless a change is necessary.

### 4. Customize the website

Update in this order:

1. Site metadata / SEO — `apps/web/src/constants/seo.ts`, `apps/web/src/app/layout.tsx`
2. Routes and nav — `apps/web/src/constants/routes.ts`, `apps/web/src/constants/navigation.ts`
3. Brand name, logo, colors, typography — theme CSS tokens, fonts in layout, `apps/web/public/images/brand/`
4. Demo / marketing copy — `apps/web/src/constants/demo-content.ts` and section components under `apps/web/src/sections/`
5. Header / footer — `apps/web/src/modules/layout/`
6. Page composition — thin `page.tsx` files that only compose sections
7. Images — `apps/web/public/images/` (use `next/image`; keep UI text in React)
8. Contact info, external links, forms
9. Responsive and accessibility polish
10. Prune unused shadcn components:

```bash
python scripts/cleanup-unused.py           # dry-run
python scripts/cleanup-unused.py --delete  # after confirming
```

Do not leave visible PawPair / template placeholders in the completed website.

### 5. Protect important behavior

- Do not expose environment variables or credentials
- Do not delete working features without explaining why
- Do not overwrite existing user work without inspecting it
- Do not run destructive Git commands against unrelated repositories
- Do not push, publish, or deploy without explicit approval
- Do not claim that placeholder integrations are functional
- Prefer Conventional Commits if committing (`feat:`, `fix:`, `docs:`, …)

### 6. Validate the result

From the project root (pnpm):

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm build-storybook
```

Optionally run `pnpm --filter web storybook` for UI review.

Fix errors introduced by customization. Clearly distinguish unrelated pre-existing errors.

### 7. Final response

Report:

- Project location
- Pages and sections created or kept
- Major branding changes
- Features configured
- Validation commands run
- Remaining placeholders
- Required environment variables (if any)
- Recommended next steps (deploy, analytics, CMS, prune components)

## Additional resources

- [references/template-structure.md](references/template-structure.md) — monorepo map and key paths
- [assets/example-brief.md](assets/example-brief.md) — intake brief template
- Template docs after clone: `docs/template/`, `docs/llm/`, `docs/about-example-site/`
