# Project Context: ehjezli

## Tech Stack
- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with modular CSS variables & typography classes
- **Icons:** `lucide-react`
- **Data Fetching:** TanStack Query (`src/app/providers/QueryProvider.tsx`)
- **Typography:** Inter (`font-sans`)

## Architecture (Feature-Sliced)
ehjezli/
├── src/
│   ├── app/
│   │   ├── layouts/        # AuthLayout.tsx, MainLayout.tsx
│   │   ├── providers/
│   │   │   ├── AppProviders.tsx      # ThemeProvider -> LanguageProvider -> QueryProvider
│   │   │   ├── LanguageProvider.tsx  # Global lang ('ar' | 'en') & dir ('rtl' | 'ltr')
│   │   │   ├── QueryProvider.tsx
│   │   │   └── ThemeProvider.tsx     # Global theme ('light' | 'dark')
│   │   ├── router/         # index.tsx
│   │   └── styles/
│   │       ├── themes/
│   │       │   ├── light.css         # :root light theme tokens
│   │       │   └── dark.css          # .dark theme tokens
│   │       ├── typography.css        # Reusable camelCase typography classes
│   │       └── index.css             # Tailwind v4 entry + @theme token mapping
│   ├── assets/             # logo.svg and static assets
│   ├── features/
│   │   └── <feature>/      # api/, components/, hooks/, locales/, types/, index.ts
│   ├── pages/              # Route-level page components
│   ├── shared/
│   │   ├── api/            # httpClient.ts
│   │   ├── components/     # Reusable UI primitives
│   │   ├── config/         # env.ts
│   │   ├── i18n/           # locales/{ar,en}/common.json, index.ts
│   │   ├── lib/
│   │   └── utils/
│   │       ├── storage.ts  # Safe localStorage wrapper (get, set, remove)
│   │       └── password.ts # getPasswordStrength() & PasswordStrengthLevel
│   └── main.tsx

## Global Providers & Hooks
- **Theme (`useTheme()` from `src/app/providers/ThemeProvider.tsx`)**
  - Exposes `{ theme, setTheme, toggleTheme }`.
  - Toggles `.dark` on `document.documentElement` and persists to `ehjezli-theme` via `storage`.
- **Language (`useLanguage()` from `src/app/providers/LanguageProvider.tsx`)**
  - Exposes `{ lang, dir, setLang, toggleLanguage }` (`'ar'` default / `'en'`).
  - Syncs `document.documentElement.dir` (`rtl`/`ltr`) and `lang`, and persists to `ehjezli-lang` via `storage`.

## Design Tokens (`src/app/styles/themes/`)

| Token | Tailwind Class Example | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `primary` | `bg-primary`, `text-primary` | `#873B48` | `#873B48` | Primary brand actions, active states |
| `secondary` | `hover:bg-secondary` | `#944452` | `#944452` | Hover states, secondary accents |
| `background` | `bg-background` | `#F7F5F5` | `#211D20` | Page canvas background |
| `surface` | `bg-surface` | `#FFFFFF` | `#2D272B` | Cards, modals, navbars, elevated panels |
| `text-primary` | `text-text-primary` | `#30282B` | `#F7F5F5` | Headings and primary body copy |
| `text-secondary` | `text-text-secondary` | `#95888C` | `#A99DA1` | Muted labels, captions, placeholders |
| `border` | `border-border` | `#E7E0E2` | `#443A3F` | Dividers, input borders, card outlines |
| `info` | `text-info` | `#3B82F6` | `#3B82F6` | Informational badges, alerts |
| `warning` | `text-warning` | `#F59E0B` | `#F59E0B` | Warning states, pending indicators |

## Typography Classes (`src/app/styles/typography.css`)
Defined in `@layer components` using camelCase naming:
- **Display / Headings:** `displayBold`, `h1Bold`, `h2Bold`, `h2SemiBold`, `h3Bold`, `h3SemiBold`
- **Body:** `bodyRegular`, `bodyMedium`, `bodySemiBold`, `bodyBold`
- **Small:** `smallRegular`, `smallMedium`, `smallSemiBold`, `smallBold`
- **Caption:** `captionRegular`, `captionMedium`, `captionBold`

## Coding Standards
- **Business-level TypeScript:** Strict typing, explicit prop interfaces, no `any`.
- **RTL/LTR First:** Always use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `border-s`, `border-e`) instead of `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`.
- **Theme-First Styling:** Never hardcode hex values; always use semantic Tailwind classes (`bg-surface`, `text-text-primary`, `border-border`, etc.) and `typography.css` classes.
- **No Per-Page CSS Files:** Use Tailwind utilities + `typography.css`; only add custom CSS for complex animations or rules Tailwind cannot express.
- **Shared Logic:** Put reusable helpers in `src/shared/utils/` and reusable UI primitives in `src/shared/components/`.
- **i18n Ready:** Keep all user-facing text in `locales/{ar,en}.json` files; consume language state via `useLanguage()`.
## Structure Conventions
- **Pages are composition only:** src/pages/* just wire a feature hook to components. State/handlers live in eatures/<feature>/hooks/use<Feature>Page.ts.
- **Navigation:** route paths in src/app/navigation/routes.ts, bottom-nav config in 
avItems.ts, active state in useBottomNav.ts, router in src/app/router.
- **Layout:** MainLayout composes HomeHeader / SimpleHeader / BottomNav from src/app/layouts/components/ (strings in layouts/locales/).
- **Shared UI (src/shared/components/):** Button (+ uttonStyles), IconButton, Badge, Chip, SectionHeader, HorizontalScroller, CoverImage, SelectField, SegmentedTabs, CarouselDots, PriceLevel, PreferenceToggles.
- **Shared helpers:** useLocale({ ar, en }) (lang, t, formatTime), useAutoRotate, cn, ormatTime, illTemplate, Localized type.
- **Feature layout:** components/, hooks/, data/, locales/, 	ypes/, constants.ts, index.ts.
