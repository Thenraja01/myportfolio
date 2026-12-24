# Portfolio Engineering & Design Rules (`AGENTS.md`)

Single source of truth for AI agents and contributors working in this Next.js portfolio.

## 1. Stack & Architecture

- **Framework:** Next.js 15 (App Router, JS/JSX), React 19, Tailwind CSS v4 (`@import "tailwindcss"` in `src/app/globals.css`).
- **Path alias:** `@/*` → `./src/*` (see `jsconfig.json`).
- **UI & Motion:** `lucide-react`, `framer-motion`, `clsx` + `tailwind-merge` via `cn()` in `src/lib/utils.js`.
- **State / Data:** React contexts in `src/context/*`; API routes in `src/app/api/*`; Firebase & GitHub helpers in `src/lib/*`.
- **Unused / WIP:** `src/components/editorial/*` files are currently empty scaffolds — do not edit unless explicitly asked.

## 2. Design System Rules

Follow the semantic tokens and utilities defined in `src/app/globals.css` (dark mode uses `.dark` class via `@custom-variant dark`):

- **Fonts:** `Plus Jakarta Sans` (`--font-plus-jakarta`, `font-sans`) and `JetBrains Mono` (`--font-jetbrains`, `font-mono`). Base `html` font-size is `15px`.
- **Color Palette (Gray/Slate Family + Indigo/Cyan/Purple Accents):**
  - Light canvas: `--bg-primary: #f8fafc`, surface: `#ffffff`, tertiary: `#f1f5f9`.
  - Dark canvas: `--bg-primary: #030712`, surface: `#0b0f19`, tertiary: `#131b2e`.
  - Primary text: `--text-primary` (`#000000` light / `#f8fafc` dark).
  - Body text: `--text-secondary` (`#1e293b` light / `#cbd5e1` dark).
  - Muted/meta: `--text-tertiary`, `--text-muted`.
  - Borders: `--border-subtle`, `--border-default`, `--border-active`, `--border-glass`.
  - Accents: Indigo (`#6366f1` / `#818cf8`), Purple (`#8b5cf6` / `#a78bfa`), Cyan (`#22d3ee`).
- **Reusable CSS Utilities (prefer over ad-hoc styles):**
  - `.bg-primary-theme`, `.bg-secondary-theme`, `.bg-tertiary-theme`
  - `.text-primary-theme`, `.text-secondary-theme`, `.text-tertiary-theme`, `.text-muted-theme`
  - `.border-theme-subtle`, `.border-theme-default`, `.border-theme-glass`
  - `.tech-pill-theme`, `.meta-pill-theme`, `.glass-card-morphism`, `.glass-panel`
- **Conventions:**
  - Always support both light and dark themes (verify contrast in both modes).
  - Prefer `rounded-full` for pills/buttons, `rounded-3xl` for glass cards, `font-mono` for badges/metadata/tabs.
  - Keep components responsive (`sm:`, `md:`, `lg:`).
  - Use `cn(...)` for conditional Tailwind classes.

## 3. Reusable Components (Do Not Duplicate)

Check and reuse existing components before writing new markup:

| Component | Path | Purpose |
| --- | --- | --- |
| `Container` | `src/components/layout/Container.jsx` | Max-width `1440px` responsive page wrapper |
| `SectionHeading` | `src/components/ui/SectionHeading.jsx` | Badge + gradient title + subtitle header |
| `Badge` | `src/components/ui/Badge.jsx` | Status/skill pill (`default`, `success`, `warning`, `purple`) |
| `Button` | `src/components/ui/button.jsx` | Animated CTA button (`primary`, `secondary`, `default`, `outline`, `ghost`) |
| `Card` | `src/components/ui/Card.jsx` | Glassmorphism card container |
| `FilterTabs` | `src/components/ui/FilterTabs.jsx` | Pill filter tabs (`indigo`, `cyan`, `indigoGlow`) |
| `SocialLinks` | `src/components/ui/SocialLinks.jsx` | GitHub / LinkedIn / Email icon links (`nav`, `footer`) |
| `TiltCard` | `src/components/3d/TiltCard.jsx` | 3D hover tilt wrapper |
| `Toast` | `src/components/ui/Toast.jsx` | Notification toast |

## 4. Context Control Map

Read **only** the files relevant to the current task:

- **Design tokens / theme:** `src/app/globals.css`, `src/context/ThemeContext.jsx`
- **Layout & navigation:** `src/app/layout.jsx`, `src/app/page.jsx`, `src/components/layout/Navbar.jsx`, `src/components/layout/Footer.jsx`
- **Hero:** `src/components/hero/Hero.jsx`, `src/components/hero/SakuraHero.jsx`
- **Skills:** `src/components/sections/Skills.jsx`, `src/components/skills/SkillCard.jsx`, `src/context/SkillsContext.jsx`
- **Projects:** `src/components/sections/Projects.jsx`, `src/components/projects/*`, `src/context/ProjectsContext.jsx`
- **Certifications:** `src/components/sections/Certifications.jsx`, `src/components/certifications/*`, `src/context/CertificationsContext.jsx`
- **Editorial (WIP):** `src/components/editorial/*`
- **API / backend:** Only the specific `src/app/api/<route>/route.js` and its `src/lib/*` helper.

Do **not** scan `node_modules/`, `.next/`, `.git/`, or unrelated sections.

## 5. AI Workflow Rules

1. **Context control:** Attach or read only files listed in the Context Control Map for the task.
2. **Reusable instructions:** Keep all portfolio design & workflow rules in this single `AGENTS.md` file.
3. **Small tasks:** Change one component or one focused feature at a time; never rebuild the whole portfolio in one prompt.
4. **Avoid repeated code:** Extract shared UI patterns into `src/components/ui/` (or helpers into `src/lib/`) when used 2+ times.
5. **Targeted changes:** Apply minimal edits to specific files; never rewrite unrelated files or reformat untouched code.
6. **Limit output:** Return code changes plus a short bullet summary (files changed + verification result). No lengthy explanations unless asked.
7. **Acceptance criteria first:** State or confirm clear, testable acceptance criteria before editing to avoid retries.

## 6. Task Prompt Template

```text
Task: <one component or targeted change>
Files: <only relevant file paths>
Reuse: <existing component/token to use>
Acceptance criteria:
- <checkable behavior / visual rule 1>
- <checkable behavior / visual rule 2>
- Light & dark modes preserved; lint/build passes
Output: Code changes + short summary only.
```

## 7. Verification Commands

- Lint: `pnpm lint` (or `npm run lint`)
- Build: `pnpm build` (or `npm run build`)
