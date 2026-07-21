# Website Direction

## Project

**Jose Adrian Buctuanon — Portfolio Revamp**

**Domain:** https://joseadrianbuctuanon.dev  
**Contact:** jose@codegourmet.io

## Reference Direction

The website should take structural and interaction inspiration from [Ryan Ritzenthaler’s portfolio](https://www.ryanritzenthaler.com/) without becoming a visual or code-level clone.

The reference works because it combines:

- An editorial portfolio layout with oversized typography
- A restrained global visual system that lets project imagery provide most of the color
- Separate journeys for browsing work, understanding services, learning about the developer, and starting an inquiry
- Strong motion design used to create transitions and reveal hierarchy
- Project case studies that combine story, technology, visuals, highlights, and performance evidence
- A playful technical layer using Three.js, custom shaders, parallax, blur, and scroll-based interactions

The JAB version should borrow these principles while using original copy, typography, composition, motion, interactive concepts, and a first-class light / dark / auto theme system.

Full visual tokens live in [`docs/branding.md`](./branding.md). Page-by-page structure lives in [`docs/pages.md`](./pages.md).

---

## Core Website Idea

### Positioning Statement

> A senior full-stack engineer who turns ambitious product ideas into fast, usable, human-centered software.

### Creative Concept

**Human-built systems in an AI-saturated world.**

The portfolio should feel like a conversation between:

1. **Human judgment** — product thinking, taste, communication, and practical decision-making
2. **Engineering depth** — scalable frontend systems, backend integrations, Shopify, AI, and automation
3. **Visible proof** — real products, real client work, measurable outcomes, and clear explanations

The experience should communicate that Jose does not simply generate interfaces. He understands businesses, creates maintainable systems, and delivers products people can actually use.

---

## Primary Goals

1. Establish Jose as a senior, product-minded full-stack engineer with 10 years of production experience.
2. Make his strongest projects easy to understand within 30–60 seconds.
3. Show range without presenting an overwhelming wall of logos or technologies.
4. Explain AI and automation experience in practical business terms.
5. Convert visitors into interview invitations, consulting inquiries, or product collaborations.
6. Create a portfolio experience memorable enough to stand out from template-based developer portfolios.
7. Support light, dark, and system-auto themes without sacrificing contrast, motion quality, or brand personality.

---

## Audience

### Primary

- Founders and startup leaders
- Engineering managers
- Product managers
- Design-led agencies
- Companies hiring senior full-stack or frontend engineers
- Teams building AI-enabled, commerce, SaaS, or custom internal products
- International clients seeking a remote senior engineer based in the Philippines

### Secondary

- Technical recruiters
- Potential collaborators
- Small businesses looking for modern web systems
- Other developers reviewing Jose’s work

---

## Desired Visitor Impression

Within the first screen:

> “This person has taste, senior-level experience, and a point of view.”

After viewing one case study:

> “He understands the product, not just the code.”

Before leaving:

> “I know what he can build, how he thinks, and how to contact him.”

---

## Experience Principles

### 1. Editorial, Not Dashboard-Like

The portfolio should feel closer to a digital magazine, design studio, or creative technology practice than a résumé website.

Use:

- Large type
- Asymmetrical but intentional spacing
- Strong visual rhythm
- Full-width project media
- Short, well-written copy blocks
- Small technical labels as supporting details

Avoid:

- Generic icon grids
- Repeated rounded cards everywhere
- Skill percentages
- Decorative gradients with no purpose
- Large walls of technology logos above the work
- Typical “Hi, I’m a developer” template layouts

### 2. Projects First

Experience and skills should be proven through case studies.

Instead of saying:

> “I am experienced with React, Next.js, Shopify, AI, and APIs.”

Show:

- What was built
- Why it mattered
- Jose’s role
- Difficult constraints
- Technical decisions
- Product or business result

### 3. Motion With Meaning

Animations must support hierarchy and spatial understanding.

Good uses:

- Reveal the hero name in controlled segments
- Transition project media into its case-study page
- Make list-view project thumbnails follow the pointer
- Reveal content as sections enter the viewport
- Use blur and scale to separate outgoing and incoming pages
- Transform the footer CTA into the contact experience
- Crossfade theme colors in 150–250 ms when the visitor changes preference

Avoid:

- Animating every paragraph
- Long page-load intros on every visit
- Excessive cursor effects
- Scroll hijacking
- Movement that delays access to content

### 4. Human Voice

Copy should sound direct, confident, and conversational.

Preferred tone:

- “I helped build…”
- “The difficult part was…”
- “We needed a system that…”
- “My role covered…”
- “Here is what changed…”

Avoid:

- “Leveraging cutting-edge technologies…”
- “Passionate developer creating innovative solutions…”
- “Pixel-perfect experiences…”
- Unverifiable business claims

### 5. Theme as Part of Craft

Light and dark modes are not an afterthought. Both themes must feel intentional, editorial, and on-brand. Auto mode should respect the visitor’s system preference by default.

---

## Recommended Technical Direction

### Core Stack

- **Next.js App Router**
- **TypeScript**
- **Tailwind CSS** or CSS Modules with design tokens
- **MDX or a headless CMS** for project case studies
- **Vercel** for hosting and previews

### Theming System

Implement a first-class light / dark / auto theme using:

- **`next-themes`** with:
  - `attribute="data-theme"`
  - `defaultTheme="system"`
  - `enableSystem`
  - storage key aligned with branding: `jab-theme`
- CSS custom properties defined in [`docs/branding.md`](./branding.md) for light and dark token sets
- A blocking inline script or `next-themes` ThemeProvider pattern that prevents flash of incorrect theme on first paint
- Color-scheme meta / `color-scheme` CSS so native form controls match the active theme

Theme modes:

| Mode | Stored value | Behavior |
|---|---|---|
| Light | `light` | Force light tokens |
| Dark | `dark` | Force dark tokens |
| Auto | `system` | Follow `prefers-color-scheme` |

Interaction rules:

- Theme toggle lives in global navigation on every page
- Theme color crossfade: **150–250 ms**
- Under `prefers-reduced-motion: reduce`, theme swaps instantly
- Both themes must meet WCAG 2.2 AA contrast
- Project-specific accent colors must remain readable on both theme backgrounds

### Motion Layer

- **GSAP + ScrollTrigger** for advanced sequences and pinned sections
- **Motion for React** for component-level transitions
- **Lenis** only for gentle smooth scrolling; native scrolling must remain usable
- **View Transitions API** as progressive enhancement where appropriate

### 3D / Shader Layer

Use Three.js sparingly. A single signature interaction is stronger than several unrelated effects.

Recommended concept:

**The Human Signal**

A subtle full-screen canvas behind the hero displays a field of structured particles or type fragments. When the pointer moves, the mechanical field briefly becomes imperfect and organic, representing human judgment interrupting generated sameness.

Implementation options:

- React Three Fiber
- Custom fragment shader
- Displacement based on pointer velocity
- Low-resolution render target for performance
- Theme-aware particle / line colors derived from `--color-text` and `--color-accent`
- Static fallback on mobile and reduced-motion devices

Do not use a generic floating sphere, chrome blob, or random particle cloud.

### Content Layer

Start with structured local content if updates are infrequent:

```text
/content/projects/*.mdx
/content/services/*.mdx
/content/experiments/*.mdx
```

Use Sanity, Prismic, or another CMS only when Jose wants frequent visual updates without code changes.

---

## Global Interaction System

### Page Load

- Display the page immediately; no forced multi-second loader.
- Apply the correct theme before first paint to avoid flash.
- Hero text may reveal over 600–900 ms.
- Project media can fade from a low-resolution placeholder.
- Navigation appears before or at the same time as the main heading.

### Navigation

Desktop navigation:

- Work
- Capabilities
- About
- Inquire
- Theme toggle (Light / Dark / Auto)

Optional small utility:

- Availability status
- Local time in Cebu / Philippines

Mobile navigation:

- Full-screen overlay
- Large text links
- Theme toggle always accessible
- Current page index or progress marker
- Contact link always visible

### Link Behavior

- Text links use an underline or duplicate-text slide effect.
- Project links reveal a thumbnail preview on desktop.
- All hover interactions must also have keyboard focus states.

### Cursor

Keep the system cursor for clarity. An optional small contextual label can follow it only over project media:

- View case study
- Open site
- Drag
- Switch view

Disable this behavior for touch devices.

### Page Transitions

Use a reusable transition language:

1. Current content softly blurs and reduces opacity.
2. A project color or neutral panel crosses the viewport.
3. The new page title enters in segmented lines.
4. Shared project media expands when navigating from a project card.

Target duration: **500–850 ms**.

---

## Homepage Direction

### Hero

The opening should be visually bold but textually simple.

Suggested structure:

```text
JOSE ADRIAN
BUCTUANON

Senior full-stack engineer building useful products,
AI-enabled systems, and high-performance web experiences.

[Philippines · Working internationally] [Available for the right team]
```

Possible rotating or interactive line:

```text
Frontend / Products / AI / Automation / Commerce
```

The hero should use one original signature interaction, not a stock portrait or generic code animation.

### Intro / Philosophy

A short section that frames Jose’s point of view:

> AI can generate more software than ever. The difficult part is still deciding what deserves to be built, making it usable, and keeping it reliable after launch.

Pair the statement with one large featured-work visual.

### Capabilities

Use 4–5 editorial service rows rather than icon cards:

- Product Engineering
- Frontend Systems
- AI & Automation
- Shopify & Commerce
- Custom Platforms

Each row should contain:

- Service name
- One-sentence explanation
- 2–4 proof tags
- One representative project image shown on hover or scroll

### Selected Work

Provide two views:

- **Visual view** — large image-led project cards
- **Index view** — compact rows with role, stack, year, and industry

Save the visitor’s selected view in local storage.

Feature approximately 6 projects on the homepage. Put the full archive on `/work`.

Suggested featured projects:

1. SBX / Revision3
2. Chatsi AI
3. OurMoneyMarket
4. Iress
5. Fitcover or a strong Shopify project
6. A personal AI, automation, or product experiment

### Experience Snapshot

Instead of a full résumé timeline, show three proof statements:

- 10 years building production web applications
- Early engineering member in a team that grew from 7 to 50
- Experience across SaaS, AI, fintech, iGaming, Shopify, and custom platforms — with international clients

Each item should link to a supporting case study or About section.

### Closing CTA

Large statement:

> Have a product that needs a real developer?

Actions:

- Start a conversation
- View résumé
- Email directly (`jose@codegourmet.io`)

The footer can begin hidden behind the CTA panel and be revealed as the panel moves upward, inspired by the reference site’s hidden-footer concept but executed with original composition.

---

## Case Study Direction

Every case study should answer six questions:

1. What is the product or business?
2. What problem was the team solving?
3. What was Jose responsible for?
4. What was technically difficult?
5. What decisions did Jose make?
6. What changed because of the work?

### Recommended Structure

1. Project title and category
2. One-paragraph summary
3. Role, timeline, team, stack, and status
4. Hero media
5. Context / challenge
6. Contribution
7. Selected feature deep dives
8. System or architecture diagram where useful
9. Outcome and evidence
10. Reflection / what Jose learned
11. Next project

### Proof Modules

Use project-specific modules such as:

- Before / after comparison
- Interactive feature prototype
- Architecture diagram
- Performance snapshot
- UI system gallery
- Technical constraint callout
- Team-growth timeline
- Product metric or operational result
- Quote from stakeholder, when available

Do not add fake performance figures. If exact metrics are unavailable, state qualitative outcomes honestly.

---

## Responsive Direction

### Desktop

- 12-column grid
- Large negative space
- Oversized 8–14vw display headings
- Hover previews and pointer-aware interactions
- Sticky side metadata on case studies
- Theme toggle visible in the sticky nav

### Tablet

- 8-column grid
- Reduce complex canvas effects
- Preserve card/index switcher
- Avoid pinned sections longer than one viewport

### Mobile

- 4-column grid
- Use 13–20 px page gutters depending on viewport
- Hero display type should remain large but wrap intentionally
- Replace hover-dependent information with visible metadata
- Disable expensive shaders by default
- Use native scrolling and shorter transitions
- Keep inquiry form single-column and easy to complete
- Keep theme toggle reachable from the mobile menu and compact nav bar

---

## Accessibility Requirements

- Meet WCAG 2.2 AA color contrast in **both light and dark themes**.
- Respect `prefers-reduced-motion`.
- Respect `prefers-color-scheme` when Auto theme is selected.
- Provide static alternatives for WebGL content.
- All project-view controls must be real buttons with labels.
- Theme toggle must expose clear accessible names and selected state.
- Preserve visible keyboard focus in both themes.
- Do not place essential text inside canvas elements.
- Use semantic page landmarks and logical heading levels.
- Avoid text smaller than 14 px for functional content.
- Images need meaningful alt text or empty alt text when decorative.

---

## Performance Requirements

Target on representative mobile hardware:

- LCP under 2.5 seconds
- INP under 200 ms
- CLS under 0.1
- Initial JavaScript kept deliberately small
- Three.js loaded only where it adds value
- Project imagery served through responsive formats
- Videos paused when off-screen
- No autoplay audio
- Theme bootstrap script remains tiny and blocking only as long as needed to set `data-theme`

Implementation rules:

- Dynamically import WebGL scenes.
- Use AVIF/WebP with correct dimensions.
- Prefer CSS for simple transitions, including theme color changes.
- Do not use ScrollTrigger for elements CSS can handle.
- Limit simultaneous blur filters.
- Test on Safari and lower-powered mobile devices.
- Verify dark and light Lighthouse scores separately if theme-dependent assets differ.

---

## Originality Guardrails

The final website may take inspiration from the reference’s principles, but it must not reuse:

- Its code
- Its custom shaders
- Its exact page compositions
- Its images or videos
- Its copy
- Its icons
- Its distinctive animation sequences frame-for-frame
- Its exact typography or color treatment

The JAB portfolio should be recognizable as its own product—especially through its dual-theme system, Philippine / international positioning, and project-first storytelling.

---

## Recommended Build Phases

### Phase 1 — Foundation

- Design tokens for light and dark themes
- Theme provider and flash-free bootstrap
- Navigation (including theme toggle) and footer
- Homepage content structure
- Work archive
- Reusable project template
- Responsive system

### Phase 2 — Content

- Write 6 strong case studies
- Select project media
- Create diagrams and feature callouts
- Build About and Capabilities pages
- Add inquiry form wired to `jose@codegourmet.io`

### Phase 3 — Motion

- Global text reveals
- Card/list transitions
- Shared project-media transitions
- Footer reveal
- Hover previews
- Theme crossfade polish

### Phase 4 — Signature Interaction

- Build the Human Signal shader or alternative original hero experiment
- Make the shader theme-aware
- Add static and reduced-motion fallbacks
- Optimize GPU and mobile performance

### Phase 5 — Quality

- Accessibility review in light and dark
- Lighthouse and Web Vitals review
- Cross-browser testing
- Content proofreading
- Analytics and conversion-event setup

---

## Success Criteria

The redesign is successful when:

- A recruiter can identify Jose’s role, seniority, and core specialties in under 15 seconds.
- A founder can understand at least one relevant business outcome in under one minute.
- The project archive remains easy to browse even with 20+ projects.
- Motion improves the experience without blocking content.
- Light, dark, and auto themes all feel intentional and pass contrast checks.
- The site feels handcrafted and technically credible.
- The experience remains fast and usable on mobile.
- International clients clearly understand Jose works remotely from the Philippines with global teams.
