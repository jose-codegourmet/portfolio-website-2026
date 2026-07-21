# Branding Direction — Jose Adrian Buctuanon Portfolio Rebrand

## 1. Brand Idea

The new portfolio should feel like a personal world, not just a developer resume.

The character you created gives the site a strong visual hook: playful, confident, a little rebellious, but still polished. It should position you as a developer who builds serious production work but does not present himself like every generic SaaS portfolio on the internet.

**Core brand concept:**

> A sharp fullstack developer with a creative brain, technical depth, and enough personality to make the work memorable.

The character becomes the mascot/avatar of the site. Not a childish cartoon, but a stylized version of you: calm, confident, slightly unserious in the right way, but clearly capable.

## 2. Brand Personality

### Main traits

- **Confident** — not begging for work, just showing capability.
- **Creative** — strong visual taste, animation, layout, and interaction design matter.
- **Technical** — fullstack, production-ready, reliable, experienced.
- **Playful** — the toy-like character gives the site charm and recall.
- **Straightforward** — copy should sound human, not corporate.

### Brand voice

The writing should feel direct and calm. Avoid sounding too formal, too motivational, or too “LinkedIn.”

Good voice direction:

> I build web products that look sharp, work fast, and actually help businesses move.

Avoid:

> I am passionate about leveraging innovative technologies to deliver scalable digital transformation solutions.

The first one feels like you. The second one feels fake.

## 3. Visual Identity

## Overall Visual Theme

The brand can be built around a contrast between:

1. **Clean developer portfolio UI** — sharp, structured, minimal, credible.
2. **Surreal toy-world character graphics** — clouds, blue sky, soft 3D figure, floating/falling poses.

This contrast is the main personality of the site.

The site should not become fully cartoonish. The character should be the accent and hero personality, while the interface remains clean and professional.

## 4. Art Direction

### Character style

The uploaded graphics suggest this direction:

- 3D vinyl toy / collectible figure look
- Glossy plastic material
- Soft rounded facial features
- Oversized head and expressive face
- Clean stylized tattoos and outfit details
- Bright blue sky background
- Puffy cloud elements
- Dreamy, playful, surreal composition
- High-saturation but soft lighting

### How to use the character

Use the character as a recurring visual system:

| Character Usage | Purpose |
|---|---|
| Sitting on rock | Main hero image; calm confidence |
| Floating/falling pose | Scroll transition, about section, or “building in motion” visual |
| Close-up head | Avatar, favicon idea, profile card, loading state |
| Standing full-body pose | About section, footer, or contact CTA |
| Cloud hand peace sign | Fun decorative graphic, cursor-following visual, section divider |

### What to avoid

- Do not use the character on every section.
- Do not make every button and card cartoonish.
- Do not overuse cloud backgrounds until the content becomes hard to read.
- Do not let the mascot overpower the actual work and case studies.

The character should make the brand memorable, but the work still needs to sell you.

## 5. Color Palette

The new palette should be pulled from the character graphics: blue sky, cloud white, toy-plastic highlights, warm shirt/tattoo accents, and grounded dark UI. The main rule is simple: **the site should feel bright and characterful, but the actual portfolio content should still feel premium and readable.**

### Recommended Main Palette — “Toy Sky Portfolio”

This should be the default brand palette for the homepage and portfolio system.

| Role | Color Name | Hex | Usage |
|---|---:|---:|---|
| Primary Sky | Sky Pop Blue | `#149DFF` | Hero accents, links, interactive highlights, cloud-world sections |
| Deep UI Blue | Midnight Cloud | `#082B4F` | Dark sections, footer, strong contrast backgrounds |
| Soft Sky Tint | Morning Blue | `#DFF2FF` | Light section backgrounds, card tint, decorative blocks |
| Cloud White | Cloud White | `#F8FBFF` | Main page background, card surfaces, negative space |
| Ink Black | Ink Black | `#111318` | Main text, nav, buttons, high-contrast UI |
| Mist Gray | Mist Border | `#D7E2EA` | Borders, dividers, subtle UI lines |
| Warm Orange | Shirt Orange | `#D96A2B` | CTA hover, badges, important highlights |
| Sun Yellow | Tiny Sun | `#F6C84C` | Small icon details, sticker accents, micro-highlights |
| Clay Brown | Grounded Clay | `#8A5A3C` | Secondary accents, earthy contrast, muted labels |
| Olive Khaki | Shorts Olive | `#6F6B4D` | Tags, secondary pills, grounded neutral accent |

### CSS Variables

Use this as the starting point for your global CSS or Tailwind theme tokens.

```css
:root {
  --color-sky-pop: #149DFF;
  --color-midnight-cloud: #082B4F;
  --color-morning-blue: #DFF2FF;
  --color-cloud-white: #F8FBFF;
  --color-ink: #111318;
  --color-mist-border: #D7E2EA;
  --color-shirt-orange: #D96A2B;
  --color-tiny-sun: #F6C84C;
  --color-grounded-clay: #8A5A3C;
  --color-shorts-olive: #6F6B4D;
}
```

### Tailwind Color Tokens

Use these names so the brand system is easy to remember while coding.

```js
colors: {
  skyPop: '#149DFF',
  midnightCloud: '#082B4F',
  morningBlue: '#DFF2FF',
  cloudWhite: '#F8FBFF',
  ink: '#111318',
  mistBorder: '#D7E2EA',
  shirtOrange: '#D96A2B',
  tinySun: '#F6C84C',
  groundedClay: '#8A5A3C',
  shortsOlive: '#6F6B4D',
}
```

### Color Usage Rules

#### Light sections

Use this for the hero, about, services, and most content blocks.

- Background: `Cloud White #F8FBFF`
- Text: `Ink Black #111318`
- Accent: `Sky Pop Blue #149DFF`
- Borders: `Mist Border #D7E2EA`
- Small highlights: `Shirt Orange #D96A2B` or `Tiny Sun #F6C84C`

#### Dark sections

Use this for selected high-impact sections only, such as tech stack, case study highlights, or footer.

- Background: `Midnight Cloud #082B4F` or `Ink Black #111318`
- Text: `Cloud White #F8FBFF`
- Accent: `Sky Pop Blue #149DFF`
- Warm punch: `Shirt Orange #D96A2B`

#### Character/image sections

For sections where the 3D character appears:

- Avoid placing heavy text directly on detailed image areas.
- Add soft overlays if text sits on sky images.
- Use white cards floating over sky backgrounds.
- Keep orange/yellow accents small so they do not fight the blue sky.

### Suggested Gradients

These can be used in hero backgrounds, section transitions, and cloud-world cards.

```css
/* Hero sky */
background: linear-gradient(180deg, #149DFF 0%, #DFF2FF 58%, #F8FBFF 100%);

/* Premium dark section */
background: radial-gradient(circle at top, #0A4F8F 0%, #082B4F 45%, #111318 100%);

/* Soft card tint */
background: linear-gradient(135deg, #FFFFFF 0%, #F8FBFF 45%, #DFF2FF 100%);
```

### Alternative Palette Options

#### Option A — Bright and playful

Best for a stronger mascot-led portfolio.

| Role | Hex |
|---|---:|
| Blue | `#149DFF` |
| White | `#F8FBFF` |
| Orange | `#D96A2B` |
| Yellow | `#F6C84C` |
| Black | `#111318` |

#### Option B — Premium and calmer

Best if you want the character to be present but the site to feel more agency-level.

| Role | Hex |
|---|---:|
| Deep Navy | `#082B4F` |
| Soft Blue | `#DFF2FF` |
| Warm Clay | `#8A5A3C` |
| Off White | `#F8FBFF` |
| Ink | `#111318` |

#### Option C — Developer/editorial

Best if you want the site to feel more like a sharp creative engineer portfolio.

| Role | Hex |
|---|---:|
| Ink | `#111318` |
| Cloud White | `#F8FBFF` |
| Electric Blue | `#149DFF` |
| Border Gray | `#D7E2EA` |
| Orange Signal | `#D96A2B` |

## 6. Typography Direction

Use existing Google Fonts so the site feels polished without relying on custom/self-hosted fonts.

### Recommended Google Font System

Use this as the main typography direction:

| Use | Google Font | Weight | Why it works |
|---|---|---:|---|
| Headings | **Space Grotesk** | 600–700 | Geometric, modern, slightly playful, strong enough for big hero text |
| Body | **Inter** | 400–500 | Clean, readable, professional, safe for long-form portfolio content |
| Labels / Code / Tags | **JetBrains Mono** | 400–600 | Developer-coded feel for stack labels, small captions, and technical details |

This combination fits the brand because:

- **Space Grotesk** adds personality without looking childish.
- **Inter** keeps the content serious and readable.
- **JetBrains Mono** reinforces your fullstack/developer identity.

### Google Fonts Import

Use this in your global CSS if you are importing through CSS:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
```

### Next.js App Router Option

If you are using Next.js, use `next/font/google` instead of a CSS import. This is cleaner and avoids layout shifts.

```tsx
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})
```

Then apply the variables in your root layout:

```tsx
<body className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
  {children}
</body>
```

### Tailwind Font Tokens

Add this to your Tailwind config:

```js
fontFamily: {
  sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
  heading: ['var(--font-space-grotesk)', 'Space Grotesk', 'system-ui', 'sans-serif'],
  mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
}
```

### Type Scale Direction

| Element | Font | Suggested Size | Notes |
|---|---|---:|---|
| Hero headline | Space Grotesk | `clamp(3rem, 8vw, 7.5rem)` | Big, confident, memorable |
| Section headings | Space Grotesk | `clamp(2rem, 4vw, 4rem)` | Editorial and bold |
| Body copy | Inter | `1rem–1.125rem` | Clean and readable |
| Small labels | JetBrains Mono | `0.75rem–0.875rem` | Stack tags, captions, tiny system copy |
| Buttons | Inter or Space Grotesk | `0.95rem–1rem` | Use medium/semi-bold weight |

### Typography Style Rules

- Keep headings large and confident.
- Use tight heading line-height: around `0.95–1.1`.
- Use comfortable body line-height: around `1.6–1.8`.
- Do not use too many uppercase labels.
- Use mono font only for small technical details, not full paragraphs.
- Avoid overly cute display fonts because the character is already playful.

### Backup Google Font Pairings

If the main system feels too playful or too common, these are also safe Google Font combinations:

| Direction | Heading | Body | Labels |
|---|---|---|---|
| More premium | Manrope | Inter | JetBrains Mono |
| More editorial | Archivo | Inter | IBM Plex Mono |
| More developer/SaaS | Geist | Inter | Geist Mono |
| More bold/personality | Space Grotesk | Manrope | JetBrains Mono |

### Final Typography Recommendation

Use:

```txt
Heading: Space Grotesk
Body: Inter
Mono/Labels: JetBrains Mono
```

This gives the portfolio enough character to match the 3D avatar, while still looking like a serious fullstack developer portfolio.

## 7. Logo / Mark Direction

The site does not need a complicated logo. The character is already a strong identity asset.

Suggested logo system:

1. **Primary wordmark:** `Jose Adrian Buctuanon`
2. **Short mark:** `JAB`
3. **Character mark:** close-up head or simplified silhouette
4. **Favicon:** character head, glasses, or cloud-hand peace sign

The `JAB` mark can be styled like a sticker, badge, or small collectible toy label.

## 8. UI Design System

### Layout feel

- Spacious sections
- Large hero typography
- Floating cards
- Rounded but not childish corners
- Subtle gradients
- Soft shadows that mimic toy/product photography
- Small animated details

### UI shapes

Use a mix of:

- Pill buttons
- Rounded cards
- Sticker-style labels
- Floating cloud graphics
- Thin-line grid overlays
- Subtle noise texture

### Buttons

Primary CTA should feel bold but clean.

Examples:

- `Let’s build something sharp`
- `View my work`
- `Talk to me`
- `Hire me`

Button style:

- Rounded pill
- Black or deep blue background
- White text
- Small warm orange hover accent
- Optional tiny arrow icon

## 9. Motion Direction

Since you care about frontend polish and animation, motion should be a core branding layer.

### Suggested animations

| Element | Motion Idea |
|---|---|
| Hero character | Slow floating/parallax movement |
| Clouds | Subtle horizontal drift |
| Case study cards | Lift/tilt on hover |
| Tech stack tags | Soft staggered entrance |
| Section labels | Marquee-style movement, but slower and cleaner than current |
| CTA button | Small magnetic hover effect |
| Page transitions | Smooth fade/slide with cloud wipe or blur |

### Important motion rule

Keep it premium. Avoid hyperactive motion.

The motion should feel like: “this person knows interaction design.”

Not: “this website is trying too hard.”

## 10. Copy Direction

The current site copy says you are an experienced fullstack developer, but it can be sharper and more memorable.

### Current positioning problem

Current hero copy is clear, but generic:

> Expert in developing and designing websites that drive business growth

It works, but many developers could say the same thing.

### New positioning options

#### Option A — Direct and polished

> I build sharp web products for brands that need more than a pretty homepage.

#### Option B — More personality

> Fullstack developer. Frontend-heavy. Design-aware. Built for real business problems.

#### Option C — Character-led

> Serious builds. Playful identity. Web products that actually move.

#### Option D — Premium client-focused

> I design and develop fast, polished web experiences for e-commerce, SaaS, and product teams.

### Recommended hero headline

> Fullstack developer with a frontend obsession and a product mindset.

### Recommended hero body

> I’m Jose, a developer from the Philippines with 9+ years of experience building fast, polished, production-ready websites and web apps. I work across React, Next.js, Shopify, backend systems, and modern AI-assisted workflows.

### CTA set

Primary:

> View my work

Secondary:

> Let’s talk

## 11. Brand Messaging Pillars

### Pillar 1: Frontend polish

You are not just a backend-capable developer. Your visual and UI taste is a major advantage.

Possible copy:

> Interfaces should not just function. They should feel considered.

### Pillar 2: Fullstack reliability

You can handle frontend, backend, APIs, integrations, dashboards, e-commerce, and deployment workflows.

Possible copy:

> I can take a feature from Figma to production without disappearing when the backend gets messy.

### Pillar 3: Business usefulness

You build things that help clients sell, manage, automate, or scale.

Possible copy:

> The goal is not just clean code. The goal is a product that does its job.

### Pillar 4: Creative edge

The character and visual world show that you have personality, not just technical skill.

Possible copy:

> Clean code, sharp UI, and just enough personality to make the work memorable.

## 12. Case Study Branding Direction

The case studies should be redesigned as “missions” or “build stories.”

Instead of presenting them like plain cards, give each case study a stronger editorial layout.

### Case study card structure

Each card can include:

- Project name
- Short punchy summary
- Role
- Stack
- Business outcome
- Visual preview
- CTA

### Example card copy

**Hangtime Gear Performance Optimization**

> Cleaned up the storefront, removed unnecessary weight, optimized assets, and improved the shopping experience without rebuilding everything from scratch.

Tags:

`Shopify` `Liquid` `Performance` `Frontend Cleanup`

### Visual treatment

- Cards can float over cloud or grid backgrounds.
- Use sticker-like stack labels.
- Use one tiny character/cloud icon per case study row.
- Add a “Before → After” metric style for performance projects.

## 13. Do / Don’t Guide

### Do

- Make the homepage feel like a personal brand world.
- Keep the character present but controlled.
- Use strong, plainspoken copy.
- Make case studies more outcome-focused.
- Let animation and interaction show your frontend skill.
- Keep layout clean enough for serious clients.

### Don’t

- Do not make the site look like a toy store.
- Do not bury your actual skills under visuals.
- Do not use too many bright colors at once.
- Do not write generic “passionate developer” copy.
- Do not over-animate every element.
- Do not make recruiters/clients hunt for your work, stack, or contact info.

## 14. Final Brand Direction Summary

The new brand should feel like this:

> A clean, high-end developer portfolio dropped into a surreal toy-sky world.

The character gives the site recall. The copy gives it confidence. The case studies prove capability. The interaction design shows taste.

The final result should make people think:

> This guy can build. And he clearly has his own style.
