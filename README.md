# ZETA — Zenith for Entrepreneurship, Technology & Advancement

The official website for **Team Zeta**, the Entrepreneurship Cell of Dhanalakshmi College of Engineering (DCE). Built for the National Entrepreneurship Challenge 2026 (NEC 2026).

## About

ZETA is a student-led innovation cell that helps students think like founders, build like engineers, and lead like the innovators this decade demands. This site serves as both a public-facing brand page and a live team onboarding portal where founding members can register themselves onto the Team Wall.

## Tech Stack

- **Framework**: React 19 + TanStack Router + TanStack Start (SSR)
- **Build**: Vite 8 + TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Motion (Framer Motion)
- **Database**: Supabase (PostgreSQL + Storage + Realtime)
- **Fonts**: Orbitron · Inter · Space Grotesk (Google Fonts)
- **Icons**: lucide-react

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase project with the `members` table and storage bucket configured

### Setup

```sh
git clone <repository-url>
cd team-zeta-forge-main
npm install
```

Create a `.env` file in the root with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
TEAM_PASSCODE=your-team-passcode
```

### Development

```sh
npm run dev
```

The site will be available at `http://localhost:8080`.

### Production Build

```sh
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/              # Logo mark and lockup image assets
├── components/
│   ├── ui/              # Shared UI primitives (Sonner toasts, etc.)
│   └── zeta/            # Page sections
│       ├── Nav.tsx       # Sticky navigation bar
│       ├── Hero.tsx      # Hero with ZETA lockup and CTAs
│       ├── About.tsx     # Brand identity (Z-E-T-A acronym)
│       ├── Vision.tsx    # Vision statement
│       ├── Mission.tsx   # Five commitments + core values
│       ├── Leadership.tsx # Team lead profile
│       ├── TeamWall.tsx  # Live member wall (Supabase realtime)
│       ├── JoinForm.tsx  # Self-registration form
│       ├── Footer.tsx    # Site footer
│       ├── BackgroundFX.tsx # Background grid, glows, vignette
│       ├── SectionHeading.tsx
│       └── MemberCard.tsx
├── integrations/
│   └── supabase/        # Supabase client (browser + server + auth)
├── lib/                 # Utilities (image compression, member logic)
├── routes/              # TanStack Router file-based routes
│   ├── __root.tsx       # Root layout, meta tags, error boundaries
│   └── index.tsx        # Home page composing all sections
├── styles.css           # Global styles and Tailwind config
├── router.tsx           # Router setup
└── server.ts            # SSR entry point
```

## Brand System

| Token       | Value                         | Usage                      |
|-------------|-------------------------------|----------------------------|
| `--blue`    | `#2062FF`                     | Primary accent, CTAs       |
| `--navy`    | `#11223D`                     | Deep panels                |
| `--graphite`| `#0D0F14`                     | Base surface               |
| `--silver`  | `#D0D5DD`                     | Primary text               |
| `--smoke`   | `#AEB6C2`                     | Muted body text            |
| `--hairline`| `rgba(208,213,221,0.14)`      | Thin borders / dividers    |

## Team

- **Team Lead & Campus Ambassador**: Balavigneshwar
- **Organization**: E-Cell, Dhanalakshmi College of Engineering
- **Challenge**: NEC 2026

## License

This project is proprietary to Team Zeta, E-Cell DCE.
