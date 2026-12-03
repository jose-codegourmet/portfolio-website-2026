# Major features

### Queue App (queue.rotra.club)
Club operators run live sessions: courts, shared queue, match requests, auto queue, generated queue, players, leaderboard, match history, payments, results.

### Player App (player.rotra.club)
Profiles, weekly performance, game history, leaderboards and a shared rank across clubs. Also serves the public session page.

### Admin App (admin.rotra.club)
Clubs and licenses, players, contact-change and club-name requests, ranking settings, feature flags.

### Public Session Page
`/s/[slug]`, no sign-in. Lives in `@rotra/session-page`, rendered by Player and by Queue's operator preview.

### Dark Mode Everywhere
Full light and dark themes in Queue, Player, Admin and the session page, driven by shared Tailwind 4 tokens in `@rotra/config`. Follows the system setting, with a toggle in each app.

### Shared Packages
`@rotra/ui` (+ Storybook), `@rotra/data`, `@rotra/schema`, `@rotra/config`, `@rotra/db` (Prisma 7 + Supabase), `@rotra/rule-cases`, `@rotra/rules-wasm`.

### Go Rules in WebAssembly
Shared queue rules written once in Go (`apps/api/internal/rules`) and built to WebAssembly for the device.

### One-Release Deploys
One Vercel Services project deploys all apps together through a GitHub Action; OpenTelemetry traces to Grafana Cloud. Marketing site at rotra.club.
