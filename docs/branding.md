# Branding

## Brand Name

**Jose Adrian Buctuanon**

Primary shorthand: **JAB**

Professional descriptor:

**Senior Full-Stack Engineer**

Secondary framing:

**Full-Stack Product Engineer**

---

## Brand Idea

### Human Judgment, Engineered

The JAB brand represents the combination of human product judgment and strong technical execution.

Jose’s value is not simply that he can produce code quickly. It is that he can understand a product, challenge weak assumptions, build the right system, and carry it into production.

The brand should feel:

- Technically sharp
- Human and direct
- Calmly confident
- Product-minded
- Experienced without feeling corporate
- Experimental without becoming impractical

---

## Brand Positioning

### Core Statement

> I build useful digital products—from polished frontend experiences to full-stack platforms, commerce systems, and AI-enabled workflows.

### Differentiator

Jose brings together:

- 10 years of production development experience (since 2016)
- Strong frontend and interaction execution
- Full-stack architecture and integrations
- Product and business understanding
- AI-assisted speed without sacrificing judgment
- Experience working with clients internationally, from the Philippines
- Experience working in both startup teams and client environments

### Brand Promise

> Clear thinking, solid engineering, and software people can actually use.

---

## Messaging Pillars

### 1. Useful Over Impressive

Beautiful interfaces matter, but the product must solve something real.

Supporting phrases:

- Built to be used, not merely launched
- Product decisions before decorative complexity
- Practical systems for real teams

### 2. Human Judgment in the AI Era

AI accelerates work. It does not replace product judgment, accountability, or taste.

Supporting phrases:

- AI-assisted, human-directed
- Fast does not have to mean careless
- A real developer behind the product

### 3. Frontend Craft With Full-Stack Depth

Jose can own polished user experiences while understanding the system behind them.

Supporting phrases:

- Interface to infrastructure
- Product experience backed by reliable systems
- Frontend quality without backend blind spots

### 4. Senior Experience Without Theater

The brand should communicate maturity through clarity and proof rather than inflated terminology.

Supporting phrases:

- Direct communication
- Decisions explained clearly
- Less hype, more working software

---

## Voice and Tone

### Voice

- First person
- Direct
- Specific
- Conversational
- Technically credible
- Occasionally playful

### Tone Examples

Preferred:

> I joined SBX while the team was still small and worked across the sports-betting experience, in-platform chat, and player-tier system.

Not preferred:

> Spearheaded the development of innovative, cutting-edge, enterprise-grade solutions across multiple verticals.

Preferred:

> The frontend was only one part of the problem. We also needed a reliable way to sync product data, handle user state, and keep the experience fast.

Not preferred:

> Leveraged a robust ecosystem of modern technologies to optimize end-to-end digital transformation.

### Writing Rules

- Prefer concrete verbs: built, designed, shipped, improved, simplified, integrated.
- Mention team context when it explains scope.
- Define technical terms when writing for non-developers.
- Keep paragraphs to 2–4 sentences.
- Use metrics only when they are real and defensible.
- Avoid describing every project as “innovative.”
- Avoid exclamation marks in professional copy except in rare playful moments.

---

## Tagline Options

### Recommended

**Real products. Real systems. A real developer.**

### Alternatives

- Human-built software for ambitious teams.
- Product judgment, backed by engineering.
- Useful products, thoughtfully engineered.
- Building what AI still cannot decide for you.
- From interface to infrastructure.

Use only one primary tagline at a time.

---

## Visual Personality

The visual identity should combine:

- Editorial typography
- Warm neutral surfaces in light mode
- Deep near-black surfaces in dark mode
- A sharp “signal” accent that works in both themes
- Functional mono typography for metadata
- Project-driven imagery
- Controlled, intentional motion

The brand should not feel like:

- A neon cyberpunk developer portfolio
- A terminal simulator
- A generic SaaS landing page
- A résumé converted into cards
- An AI-generated gradient showcase

---

## Color System

The palette is theme-aware. Light mode keeps the warm editorial paper look inspired by restrained portfolio references such as [ryanritzenthaler.com](https://www.ryanritzenthaler.com/). Dark mode inverts the hierarchy while preserving the same accent and typographic personality.

### Shared Tokens

| Token | Hex | Use |
|---|---:|---|
| Signal Lime | `#C7FF3E` | Active states, availability, key interaction moments (both themes) |
| Ink | `#10110F` | Light-mode text; dark-mode page background |
| Clean White | `#FCFCF8` | Dark-mode text; elevated panels on dark surfaces |

### Light Theme

| Token | Hex | CSS variable | Use |
|---|---:|---|---|
| Background | `#F2F0E8` | `--color-bg` | Main page background (Warm Paper) |
| Surface | `#E8E5DA` | `--color-surface` | Secondary sections and cards (Soft Paper) |
| Text | `#10110F` | `--color-text` | Primary text |
| Text Muted | `#65675F` | `--color-text-muted` | Supporting text and metadata (Graphite) |
| Border | `#C9C7BC` | `--color-border` | Borders, rules, dividers (Hairline) |
| Accent | `#C7FF3E` | `--color-accent` | Signal Lime |
| Inverted Text | `#FCFCF8` | `--color-text-inverted` | Text on dark panels and accent-filled controls |

### Dark Theme

| Token | Hex | CSS variable | Use |
|---|---:|---|---|
| Background | `#10110F` | `--color-bg` | Main page background (Ink) |
| Surface | `#1A1B18` | `--color-surface` | Elevated sections and cards |
| Text | `#FCFCF8` | `--color-text` | Primary text (Clean White) |
| Text Muted | `#A8AAA2` | `--color-text-muted` | Supporting text and metadata (lighter graphite for AA contrast) |
| Border | `#2E2F2B` | `--color-border` | Borders, rules, dividers |
| Accent | `#C7FF3E` | `--color-accent` | Signal Lime (unchanged) |
| Inverted Text | `#10110F` | `--color-text-inverted` | Text on accent-filled controls |

### Theme Modes

The site supports three modes:

| Mode | Behavior |
|---|---|
| **Light** | Always uses the light token set |
| **Dark** | Always uses the dark token set |
| **Auto** (default) | Follows `prefers-color-scheme` |

Persistence:

```text
localStorage: jab-theme
```

Allowed values: `light` | `dark` | `system`

Default: `system` (Auto)

### Accent Rules

Signal Lime should be used sparingly in both themes:

- Active navigation marker
- Availability indicator
- Button hover or focus state
- Selected project-view switch
- Theme toggle active segment
- Small shader highlights
- One or two important words in a hero treatment

Do not use it as the background of every button or card.

On dark backgrounds, Signal Lime remains high-contrast. On light backgrounds, pair it with Ink text when used as a fill.

### Project Colors

Each case study may introduce one project-specific color derived from its visual assets. The global UI remains neutral so individual projects feel distinct. Project accents must still meet WCAG AA against the active theme background when used for text or critical UI.

### Contrast Requirements

- All text and interactive elements must meet WCAG 2.2 AA in both light and dark themes.
- Do not rely on accent color alone to convey state.
- Theme transitions must not leave temporary low-contrast states.

---

## Typography

Use Google Fonts for an accessible and reproducible implementation.

### Primary Display

**Instrument Serif**

Use for:

- Large editorial statements
- Section titles
- Selected words in the hero
- Project-page display titles

Character:

- Expressive
- Human
- Editorial
- Contrasts well with a clean sans serif

### Primary Sans Serif

**Manrope**

Use for:

- Body copy
- Navigation
- Buttons
- Service descriptions
- Forms

Character:

- Modern
- Clear
- Technical without feeling cold

### Technical / Metadata

**IBM Plex Mono**

Use for:

- Technologies
- Dates
- Project status
- Index numbers
- Local time
- Theme labels
- Small interface labels

### Suggested Type Scale

| Role | Desktop | Mobile | Notes |
|---|---:|---:|---|
| Hero display | `clamp(5rem, 12vw, 12rem)` | `18vw` | Tight line height, deliberate wraps |
| Page display | `clamp(4rem, 9vw, 9rem)` | `16vw` | Serif or mixed treatment |
| Section heading | `clamp(2.75rem, 6vw, 6rem)` | `12vw` | Short phrases only |
| Lead copy | `clamp(1.4rem, 2.2vw, 2.2rem)` | `1.35rem` | Maximum 20–26 words per line group |
| Body | `1rem–1.125rem` | `1rem` | Line height 1.5–1.65 |
| Metadata | `0.72rem–0.82rem` | `0.72rem` | Uppercase optional, mono |

### Typography Behavior

- Use serif and sans together within important headings.
- Avoid applying the serif to long paragraphs.
- Keep metadata compact, but never so small that it becomes decorative noise.
- Use optical line breaks rather than relying only on browser wrapping.
- Limit all-uppercase text to short labels.

---

## Logo Direction

The portfolio does not need a traditional standalone logo. Jose’s name should be the primary identity.

### Primary Wordmark

```text
JOSE ADRIAN
BUCTUANON
```

Treatment:

- Large sans-serif uppercase
- Tight tracking
- Custom line break
- Optional serif insertion for one word or letter group

### Compact Mark

**JAB/**

The slash suggests:

- A path
- A command
- Continuation
- Building forward

Use in:

- Favicon
- Mobile navigation
- Loading placeholder
- Social avatar
- Small footer signature

Do not imitate another developer’s monogram.

---

## Graphic Language

### Lines and Rules

Use thin hairlines to divide content. Rules should help organize information, not decorate empty space. Hairline color follows `--color-border` so dividers adapt to the active theme.

### Index Numbers

Use project or section numbering such as:

```text
01 / Selected Work
02 / Capabilities
03 / About
```

This adds technical structure to the editorial layout.

### Image Treatments

- Keep project screenshots crisp and accurately colored.
- Use browser chrome only when it adds context.
- Combine full-bleed crops with detail crops.
- Use subtle grain only on editorial or personal photography, not product screenshots.
- Avoid placing every screenshot inside the same floating device mockup.

### Diagrams

Architecture and workflow diagrams should look like part of the brand:

- Theme-aware background (`--color-bg` or `--color-surface`)
- Theme-aware ink lines (`--color-text`)
- Mono labels
- Signal Lime for active flow
- Minimal arrows and clear grouping

### Icons

Prefer text labels and simple arrows. When icons are needed:

- Use thin, geometric strokes
- Keep one consistent set
- Avoid colorful 3D icons
- Avoid unnecessary technology icons in the hero

---

## Motion Identity

### Motion Traits

- Precise
- Weighty
- Smooth
- Slightly unexpected
- Never frantic

### Timing

| Interaction | Duration |
|---|---:|
| Hover feedback | 150–250 ms |
| Theme color crossfade | 150–250 ms |
| Text reveal | 500–900 ms |
| Page transition | 500–850 ms |
| Large image expansion | 650–1000 ms |
| Section entrance | 450–700 ms |

### Easing

Use a small controlled set:

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.76, 0, 0.24, 1);
--ease-snap: cubic-bezier(0.22, 1, 0.36, 1);
```

### Signature Motion

The visual system should repeatedly move between:

- Structured and organic
- Sharp and blurred
- Mechanical and human
- Index-like and image-led

This duality supports the brand concept of human judgment within modern technical systems.

### Reduced Motion

When `prefers-reduced-motion: reduce` is active:

- Theme changes swap instantly (no color crossfade)
- Page transitions become simple fades or hard cuts
- Signature canvas interactions show a static fallback

---

## UI Components

### Buttons

Primary button:

- Text and arrow
- Minimal border or underline
- Expands or inverts on hover
- 44 px minimum touch height

Secondary button:

- Plain text link
- Animated underline
- No unnecessary pill shape

### Theme Toggle

A persistent three-way control for Light / Dark / Auto.

Requirements:

- Segmented control or compact icon group (Sun / Moon / Auto)
- 44 px minimum touch height
- Active segment marked with Signal Lime or inverted fill
- Clear accessible labels: “Light”, “Dark”, “Auto”
- Visible keyboard focus
- Instant swap under reduced motion; 150–250 ms crossfade otherwise
- Positioned in global navigation on desktop and mobile

Do not hide theme preference behind a settings-only surface. Visitors should be able to switch within one click from any page.

### Project Tags

- IBM Plex Mono
- Thin border or plain inline text
- 2–5 tags visible by default
- Additional tags inside the case study

### Cards

Project cards may use square corners or a subtle 2–6 px radius. Avoid exaggerated 24–32 px rounded corners unless the project’s own design calls for them. Card surfaces use `--color-surface` so they adapt to the active theme.

### Forms

- Large labels
- Underlined or lightly bordered fields
- Clear validation
- Plain-language helper text
- Multi-step inquiry only when it meaningfully reduces cognitive load

---

## Personal Photography

Personal imagery should feel real and understated.

Recommended subjects:

- Jose working in a natural environment
- A candid portrait rather than a corporate headshot
- Hands, workspace, notebooks, devices, or physical hobbies
- Philippine / Cebu context used subtly, without turning the site into a travel page

Treatment:

- Natural light
- Slightly warm color grade
- Minimal retouching
- No artificial “developer with holograms” imagery
- No fake office scenes

---

## Content Labels

Recommended navigation labels:

- Work
- Capabilities
- About
- Inquire

Recommended project metadata:

- Role
- Team
- Timeline
- Status
- Platform
- Stack
- Industry

Recommended CTA language:

- View case study
- See the system
- Open live product
- Start a conversation
- View full work archive
- Download résumé

Avoid vague labels such as “Explore More” when a specific action is available.

---

## Contact and Identity Facts

Use consistently across the site:

| Field | Value |
|---|---|
| Full name | Jose Adrian Buctuanon |
| Born | February 19, 1995 (About page only; not a hero stat) |
| Role | Senior Full-Stack Engineer |
| Experience | 10 years (developer since 2016) |
| Location | Based in the Philippines (Cebu); works with clients internationally |
| Website | https://joseadrianbuctuanon.dev |
| Email | jose@codegourmet.io |

---

## Brand Checklist

Before publishing, confirm:

- The site reads as Jose’s identity, not a replica of the reference.
- The hero communicates role and value without scrolling.
- Work receives more visual emphasis than the technology list.
- Every major claim has proof somewhere on the site.
- Accent color is controlled.
- Light, dark, and auto themes all meet contrast requirements.
- Theme preference persists and respects system preference when Auto is selected.
- Motion has a static and reduced-motion state.
- Copy sounds like a person, not a corporate generator.
- Project images are real, high-quality, and consistently prepared.
- Experience is stated as 10 years, not an outdated figure.
- International client work is visible without overstating location as a limitation.
