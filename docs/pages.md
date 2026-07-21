# Pages

## Sitemap

```text
/
├── /work
│   └── /work/[project-slug]
├── /capabilities
├── /about
├── /inquire
├── /lab                 optional
├── /resume              optional HTML résumé
├── /privacy             if analytics or inquiry storage requires it
└── /api/inquiry         server endpoint / action
```

Recommended top navigation:

```text
JAB/        Work        Capabilities        About        Inquire        [Light|Dark|Auto]
```

The structure intentionally separates four visitor needs:

1. **Work** — “Show me what you have built.”
2. **Capabilities** — “Can you solve my kind of problem?”
3. **About** — “Who are you, and how do you work?”
4. **Inquire** — “How do we start?”

Theme preference is a global control, not a page. It appears on every route.

Related docs:

- [`docs/branding.md`](./branding.md) — visual system, light/dark tokens, voice
- [`docs/website-direction.md`](./website-direction.md) — experience principles and tech direction

---

# 1. Homepage `/`

## Purpose

Provide a memorable introduction, demonstrate credibility, and route visitors to relevant work.

## Section Order

### 1. Global Navigation

Content:

- Compact JAB/ mark
- Work
- Capabilities
- About
- Inquire
- Theme toggle (Light / Dark / Auto)
- Optional availability status

Behavior:

- Initially transparent or blended with hero
- Becomes a compact sticky bar after the first viewport
- Active route is clearly indicated
- Theme preference persists via `localStorage: jab-theme`
- Mobile menu opens into a full-screen text-led navigation layer
- Theme toggle remains reachable in both desktop sticky nav and mobile overlay

### 2. Hero

Content hierarchy:

1. Full name
2. Role and value proposition
3. Location / availability metadata
4. Primary CTA
5. Signature visual interaction

Suggested copy structure:

```text
JOSE ADRIAN
BUCTUANON

Senior full-stack engineer building useful products,
AI-enabled systems, and high-performance web experiences.

Based in the Philippines, working with clients internationally.

[View selected work] [Start a conversation]
```

Optional supporting statement:

```text
Real products. Real systems. A real developer.
```

### 3. Point of View

Headline:

```text
Software is easier to generate.
Useful software is still difficult to build.
```

Body:

A concise explanation of Jose’s approach to AI, product thinking, and engineering.

Visual:

- One large project crop
- Interactive typographic field
- Or original shader transition from mechanical to organic behavior

### 4. Capabilities Preview

Layout:

Five large rows separated by lines.

Rows:

1. Product Engineering
2. Frontend Systems
3. AI & Automation
4. Shopify & Commerce
5. Custom Platforms

Each row includes:

- Index number
- Capability name
- 1–2 sentence description
- Proof tags
- Relevant project preview
- Link to `/capabilities#section-id`

### 5. Selected Work

Header:

```text
Selected Work                   [Visual / Index]
```

Recommended projects:

| Priority | Project | Core proof |
|---:|---|---|
| 1 | SBX / Revision3 | Startup scale, betting, chat, player tiers, team growth |
| 2 | Chatsi AI | AI-enabled product, multi-tenant platform, product ownership |
| 3 | OurMoneyMarket | Fintech portal, Next.js, Salesforce integration |
| 4 | Iress | Financial-services engineering experience |
| 5 | Fitcover or another Shopify project | Commerce and polished frontend execution |
| 6 | Original product / automation experiment | Current interests and independent thinking |

#### Visual View

Each card contains:

- Project title
- Category
- Role
- Year / status
- Large media
- 2–4 technology tags

Alternate image aspect ratios to create rhythm, but keep alignment intentional.

#### Index View

Columns:

```text
No. | Project | Contribution | Industry | Stack | Year
```

Hover behavior:

- Floating project thumbnail
- Row text shifts slightly
- Active project color appears subtly

Mobile behavior:

- Metadata stacks under the title
- Thumbnail remains visible rather than hover-only

### 6. Experience Proof

Use large evidence statements instead of counters that animate from zero.

Example:

```text
10 years building production products
7 → 50 team growth during the SBX engagement
Frontend, backend, commerce, AI, and integrations for international clients
```

Each proof links to a relevant About or case-study section.

### 7. Selected Clients / Industries

Optional compact ticker or grid:

- Fintech
- iGaming
- AI
- E-commerce
- SaaS
- Healthcare
- Art and culture
- Fitness

Client names can be shown beneath the category or revealed on interaction.

Do not create a large wall of logos without context.

### 8. About Preview

Content:

- Short first-person statement
- Real photo
- Working style
- Link to About

Suggested heading:

```text
A frontend eye with full-stack responsibility.
```

### 9. Closing CTA / Footer Reveal

CTA:

```text
Have a product that needs a real developer?
```

Actions:

- Inquire
- Email (`jose@codegourmet.io`)
- LinkedIn
- GitHub
- Résumé

Footer content:

- Featured work links
- Capabilities links
- Location: Philippines · Working internationally
- Local time (Cebu)
- Copyright
- Small JAB/ mark
- Theme toggle may also appear in the footer for convenience, but nav remains the primary control

---

# 2. Work Archive `/work`

## Purpose

Present the complete project archive in a browsable, filterable format.

## Intro

```text
WORK

Products, platforms, commerce experiences, and client systems
built across 10 years of production work.
```

## Controls

- Visual / Index view switch
- Filter by category
- Filter by contribution
- Optional year filter

Suggested categories:

- Product Engineering
- AI & Automation
- Frontend
- Full-Stack
- Commerce
- Platforms

Suggested industry tags:

- AI
- Fintech
- iGaming
- Healthcare
- Fitness
- Retail
- Arts

## Project Item Data

```ts
type ProjectSummary = {
  slug: string;
  title: string;
  client?: string;
  excerpt: string;
  year: number;
  status: "live" | "ongoing" | "archived" | "concept";
  role: string;
  categories: string[];
  industries: string[];
  technologies: string[];
  thumbnail: Media;
  accentColor?: string;
  featured: boolean;
};
```

## Empty Filter State

Use human copy:

```text
No projects match those filters yet.
Clear filters to view the full archive.
```

---

# 3. Project Case Study `/work/[project-slug]`

## Purpose

Explain the product, Jose’s contribution, technical thinking, and outcome.

## Standard Section Order

### 1. Project Header

Content:

- Project / client title
- Short project descriptor
- One-paragraph overview
- Role
- Timeline
- Team
- Industry
- Status
- Technologies
- External link, when public

Example:

```text
SBX
Crypto iGaming Platform

I joined while the product team was still small and helped build core
parts of the player experience, including sports betting, in-platform
chat, and the player-tier system.
```

### 2. Hero Media

Options:

- Full-width interface video
- Large screenshot sequence
- Product montage
- Interactive feature demo

The hero should establish the visual identity of the project rather than reuse the portfolio’s global accent.

### 3. Context

Explain:

- What the company or product does
- Product stage when Jose joined
- User or business need
- Team context
- Relevant constraints

### 4. Challenge

Focus on 1–3 meaningful problems.

Example categories:

- Complex real-time state
- Multi-tenant requirements
- Legacy integrations
- Performance at scale
- Design-system consistency
- Team growth and maintainability
- Compliance or data constraints

### 5. Role and Contribution

Use a clear split:

```text
I owned / led
I collaborated on
I did not own
```

This makes the case study credible and avoids overstating responsibility.

### 6. Feature Deep Dives

Each feature module contains:

- Feature title
- User or business need
- Jose’s contribution
- Technical implementation
- Visual proof
- Result or learning

Recommended maximum: 3–5 feature modules.

Example for SBX:

1. Sports-betting experience
2. In-platform chat system
3. Player-tier system
4. Shared UI system
5. Scaling engineering patterns as the team grew

### 7. Architecture / System View

Use when the technical system is a meaningful part of the story.

Possible diagram:

```text
Client App
   ↓
Next.js / React Interface
   ↓
API or GraphQL Layer
   ↓
Domain Services
   ↓
Database / Third-party Systems / Events
```

Explain tradeoffs rather than listing boxes. Diagram colors should follow the active theme tokens.

### 8. Outcome

Use real evidence:

- Product launched or remains live
- Team adoption
- Faster delivery
- Reduced duplication
- Improved maintainability
- Enabled a new product workflow
- Supported growth in product or engineering scope

When exact metrics are unavailable:

```text
The shared system made it easier for the larger team to ship consistent
features without recreating the same interface patterns.
```

Do not invent percentages.

### 9. Reflection

A brief first-person lesson:

- What would Jose repeat?
- What would he change?
- What did the project teach him?

### 10. More Work

Show 2–4 related projects and a link to the archive.

### 11. Closing CTA

Use a project-relevant CTA:

```text
Building a product with similar challenges?
Let’s talk about the system behind it.
```

---

# 4. Capabilities `/capabilities`

## Purpose

Help potential clients or employers map their needs to Jose’s experience.

This page should function similarly to a “solutions examples” page: organize real work by the problem solved, not only by technology.

## Header

```text
CAPABILITIES

From polished interfaces to the systems behind them.
```

## Capability Sections

### 1. Product Engineering

Description:

End-to-end product development for customer-facing applications and internal systems.

Proof areas:

- SaaS applications
- Dashboards and portals
- Authentication and permissions
- Design systems
- Product analytics
- API integrations

Relevant examples:

- Chatsi AI
- SBX
- OurMoneyMarket

### 2. Frontend Systems

Description:

High-quality React and Next.js interfaces designed for performance, accessibility, and maintainability.

Proof areas:

- React / Next.js architecture
- TypeScript
- Component systems
- Responsive interfaces
- Animation and interaction
- Testing

### 3. AI & Automation

Description:

Practical AI-enabled features and workflows that improve how users or teams get work done.

Proof areas:

- Chat and assistant interfaces
- Retrieval and training workflows
- Prompt-driven product features
- Workflow automation
- Analytics and observability
- Human approval and fallback states

Avoid presenting basic API calls as deep AI expertise. Explain actual product responsibility.

### 4. Shopify & Commerce

Description:

Storefronts, Shopify integrations, and custom commerce experiences.

Proof areas:

- Shopify Liquid
- Headless Shopify
- Hydrogen / Remix
- Storefront API
- Checkout and third-party integrations
- Performance and conversion-focused frontend work

### 5. Custom Platforms and Integrations

Description:

Systems that connect applications, third-party services, data, and internal workflows.

Proof areas:

- Salesforce integration
- CMS integration
- GraphQL and REST APIs
- PostgreSQL / Supabase
- Background jobs and email systems
- Role-based access

## Section Template

Each section includes:

1. Large capability title
2. Plain-language description
3. Typical problems solved
4. Technologies used
5. 2–4 project examples
6. Link to relevant case studies
7. Optional inquiry CTA

---

# 5. About `/about`

## Purpose

Build trust through personal context, career story, skills, and working approach.

## Section Order

### 1. Intro

```text
ABOUT

I’m Jose, a senior full-stack engineer based in the Philippines.
I started in design and moved into engineering, which still shapes
how I approach products today. I’ve been building software since 2016
and work with clients internationally.
```

Optional personal detail (light, not hero-level):

```text
Born February 19, 1995 · Based in Cebu, Philippines
```

Include a real portrait or candid image.

### 2. Career Story

Use 3–5 chapters rather than a long biography:

1. Graphic-design foundation
2. Transition into frontend development
3. Full-stack and product ownership
4. Startup and team-growth experience
5. Current focus on AI, automation, and usable products

### 3. How I Work

Suggested principles:

- Understand the real problem first
- Make complexity visible
- Build the smallest durable system
- Communicate decisions clearly
- Improve the product after launch

### 4. Experience Timeline

Compact rows:

```text
Year range | Company / engagement | Role | Main contribution
```

Do not include every minor engagement. Prioritize the work that supports current positioning.

### 5. Skills

Group by function rather than presenting one giant logo ticker.

#### Product and Frontend

- React
- Next.js
- TypeScript
- Tailwind CSS
- State management
- Design systems
- Testing
- Motion / WebGL where relevant

#### Backend and Data

- Node.js
- NestJS
- PostgreSQL
- Supabase
- Prisma
- GraphQL
- REST APIs

#### Commerce and Content

- Shopify
- Liquid
- Hydrogen / Remix
- Contentful
- Sanity
- Strapi
- WordPress

#### Platform and Delivery

- Vercel
- AWS
- Docker
- CI/CD
- Analytics and monitoring

### 6. Current Focus

- AI-enabled products
- Automation
- Frontend systems
- Product engineering
- Building usable products

### 7. Personal Notes

Keep this short and natural. Include hobbies or interests only when they make Jose more memorable and comfortable sharing them. Birth date may appear here as a quiet biographical note if desired; never as a hero metric.

### 8. CTA

```text
Need someone who can think through the product and build it?
Start a conversation — jose@codegourmet.io
```

---

# 6. Inquiry `/inquire`

## Purpose

Collect enough information to qualify an opportunity without making contact feel difficult.

## Recommended Format

Two-step form inspired by the reference’s low-friction sequence, but with original fields and writing.

### Step 1 — Contact

- Name
- Email
- Company / team, optional
- Reason for reaching out

Options:

- Full-time role
- Contract project
- Product collaboration
- Technical consulting
- Other

### Step 2 — Context

Fields change slightly based on reason.

For a project:

- What are you building?
- Current stage
- Services needed
- Budget range
- Timeline
- Relevant link

For a role:

- Role title
- Company
- Employment type
- Location / time-zone expectations
- Compensation range, optional
- Job description link

### Confirmation State

```text
Thanks—your message is in.
I’ll review the details and reply by email.
```

Add direct email as a fallback: **jose@codegourmet.io**

## Form Requirements

- Save partial state locally between steps.
- Validate fields inline.
- Do not clear the form after an error.
- Use spam protection that does not create unnecessary friction.
- Send server-side notifications to `jose@codegourmet.io`.
- Store only information required to respond.
- Add a privacy notice if submissions are stored.
- Form chrome must remain readable in both light and dark themes.

---

# 7. Lab `/lab` — Optional

## Purpose

Show current curiosity beyond client work.

Possible content:

- AI interface experiments
- Automation tools
- Motion studies
- Three.js / shader explorations
- Small open-source utilities
- Product concepts

Each experiment includes:

- Name
- One-sentence premise
- Demo or video
- What was learned
- Source link, when public

This page should not contain unfinished work with no explanation.

---

# 8. Résumé `/resume` — Optional

Provide an accessible HTML version and a PDF download.

Sections:

- Summary
- Core skills
- Experience
- Selected work
- Education
- Contact

Keep visual styling aligned with the main site (including theme support) but optimize it for scanning and printing. Print styles may force a light theme for paper readability.

---

# Global Components

## Navigation

```ts
type NavigationItem = {
  label: string;
  href: string;
  index: string;
};
```

Required utility controls in the nav chrome:

- Theme toggle (`light` | `dark` | `system`)
- Optional availability status
- Optional local time

## Theme Toggle

```ts
type ThemePreference = "light" | "dark" | "system";

// localStorage key: jab-theme
```

Behavior:

- Segmented control or icon group: Light / Dark / Auto
- 44 px minimum touch height
- Active state uses Signal Lime or inverted fill
- Instant swap when `prefers-reduced-motion: reduce`
- 150–250 ms color crossfade otherwise
- Present on every page; do not bury in a settings drawer

## Project Gallery

Supports:

- Image
- Video
- Before / after
- Side-by-side media
- Browser mockup
- Caption
- Full-screen viewer

## Project Index Switcher

States:

- `visual`
- `index`

Persist preference:

```text
localStorage: jab-project-view
```

## Section Heading

Content:

- Index
- Eyebrow
- Display title
- Optional supporting description

## CTA Panel

Variants:

- General inquiry
- Role inquiry
- Project-related inquiry
- Next case study

## Footer

Content model:

```ts
type FooterData = {
  featuredProjects: Link[];
  navigation: Link[];
  socialLinks: Link[];
  email: string; // jose@codegourmet.io
  location: string; // Philippines · Working internationally
  localTimeZone?: string; // Asia/Manila
  availability?: string;
};
```

---

# Suggested Project Content Model

```ts
type Project = {
  slug: string;
  title: string;
  client?: string;
  descriptor: string;
  summary: string;
  context: string;
  challenge: RichText;
  role: string;
  contribution: RichText;
  nonResponsibilities?: string[];
  team?: string;
  timeline?: string;
  completedAt?: string;
  status: "live" | "ongoing" | "archived" | "concept";
  industry: string[];
  capabilities: string[];
  technologies: string[];
  heroMedia: Media;
  gallery: Media[];
  features: ProjectFeature[];
  architecture?: Diagram;
  outcomes: Outcome[];
  reflection?: RichText;
  externalUrl?: string;
  sourceUrl?: string;
  accentColor?: string;
  featured: boolean;
  seo: SEOData;
};
```

```ts
type ProjectFeature = {
  title: string;
  problem: string;
  contribution: RichText;
  implementation?: RichText;
  media: Media[];
  outcome?: string;
};
```

---

# Route Transition Map

| From | To | Transition |
|---|---|---|
| Home project card | Case study | Expand shared project media |
| Work index row | Case study | Thumbnail grows from pointer-side preview |
| Any page | Inquire | CTA panel expands into form background |
| Case study | Next case study | Current hero collapses; next accent fills viewport |
| Mobile menu | Page | Menu text exits upward; page title rises from below |
| Theme change | Same page | Token crossfade 150–250 ms; instant under reduced motion |

All transitions must have reduced-motion alternatives.

---

# SEO Structure

## Homepage

Focus:

- Senior full-stack engineer
- React / Next.js developer
- Product engineer
- AI and automation developer
- Philippines / remote / international clients

## Work Pages

Each project should have:

- Unique title and description
- Client / product name
- Role and technology context
- Social sharing image
- Structured breadcrumbs

## Capabilities

Use plain-language headings that match how clients search:

- Full-stack product development
- Next.js development
- AI product development
- Shopify development
- Custom platform integrations

Do not stuff keywords into display copy.

---

# Analytics Events

Recommended events:

```text
nav_click
hero_cta_click
theme_changed
project_view_switch
project_filter_used
project_opened
external_project_opened
resume_downloaded
inquiry_started
inquiry_step_completed
inquiry_submitted
case_study_completed
```

Track meaningful decisions, not every scroll pixel. For `theme_changed`, record the selected preference (`light`, `dark`, or `system`).

---

# Initial Content Priority

Publish a smaller complete site before a large incomplete one.

## Launch Minimum

- Homepage
- Work archive
- 4 complete case studies
- Capabilities page
- About page
- Inquiry page
- Light / dark / auto theme support
- Responsive and reduced-motion states

## First Case Studies to Write

1. SBX / Revision3
2. Chatsi AI
3. OurMoneyMarket
4. A strong Shopify or commerce project

Then add Iress, Fitcover, and other engagements as complete stories become available.
