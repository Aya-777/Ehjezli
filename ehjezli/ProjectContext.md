# Project Context: ehjezli

## Tech Stack
- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS (semantic CSS variables for light/dark themes)
- **Data Fetching:** TanStack Query (`src/app/providers/QueryProvider.tsx`)
- **Internationalization:** i18n (`en` & `ar`, RTL/LTR support via `src/shared/i18n/`)
- **Typography:** Inter (`font-sans`)

## Architecture (Feature-Sliced)
ehjezli/
├── src/
│   ├── app/
│   │   ├── layouts/        # AuthLayout.tsx, MainLayout.tsx
│   │   ├── providers/      # AppProviders.tsx, QueryProvider.tsx, ThemeProvider.tsx
│   │   ├── router/         # index.tsx
│   │   └── styles/         # index.css
│   ├── assets/
│   ├── features/
│   │   └── <feature>/      # api/, components/, hooks/, locales/, types/, index.ts
│   ├── pages/              # Route-level page components
│   ├── shared/
│   │   ├── api/            # httpClient.ts
│   │   ├── components/     # Reusable UI primitives (Button, Input, Card, Modal, etc.)
│   │   ├── config/         # env.ts
│   │   ├── i18n/           # locales/{ar,en}/common.json, index.ts
│   │   ├── lib/
│   │   └── utils/
│   └── main.tsx

## Design Tokens

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `primary` | `#873B48` | `#873B48` | Primary brand actions, active states |
| `secondary` | `#944452` | `#944452` | Hover states, secondary accents |
| `background` | `#F7F5F5` | `#211D20` | Page canvas background |
| `surface` | `#FFFFFF` | `#2D272B` | Cards, modals, navbars, elevated panels |
| `textPrimary` | `#30282B` | `#F7F5F5` | Headings and primary body copy |
| `textSecondary` | `#95888C` | `#A99DA1` | Muted labels, captions, placeholders |
| `border` | `#E7E0E2` | `#443A3F` | Dividers, input borders, card outlines |
| `info` | `#3B82F6` | `#3B82F6` | Informational badges, alerts |
| `warning` | `#F59E0B` | `#F59E0B` | Warning states, pending indicators |

## Coding Standards
- **Business-level TypeScript:** Strict typing, explicit prop interfaces, no `any`.
- **RTL/LTR First:** Always use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `border-s`, `border-e`) instead of `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`.
- **Theme-First Styling:** Never hardcode hex values in components; always use semantic Tailwind classes (`bg-background`, `bg-surface`, `text-text-primary`, `text-text-secondary`, `border-border`, `bg-primary`, `hover:bg-secondary`).
- **i18n Ready:** No hardcoded user-facing strings; structure text to be easily pulled from translation keys (`en` / `ar`).
- **Clean Separation:** Keep UI dumb/presentational in `components/`, API calls in `api/`, and React Query hooks in `hooks/`.