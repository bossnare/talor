# Talor web (Next.js)

Next.js 16 (App Router) · React 19 · Tailwind v4 · Supabase auth · TanStack Query · Tiptap.

```bash
cp .env.example .env.local   # fill the 4 values
npm install
npm run dev
```

Env vars were renamed from Vite: `VITE_API_URL` → `NEXT_PUBLIC_API_URL`,
`VITE_SUPABASE_URL` → `NEXT_PUBLIC_SUPABASE_URL`, `VITE_PUBLIC_ANON_KEY` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
`VITE_SITE_URL` → `NEXT_PUBLIC_SITE_URL`.

## Structure

```
src/
  app/                    routes only (thin files)
    layout.tsx            fonts, providers, <LoginDialog/>
    (marketing)/page.tsx  landing  →  /
    (app)/                private, with sidebar / tab bar
      app/page.tsx        notes overview   →  /app
      app/trash/page.tsx  trash            →  /app/trash
    (focus)/              private, no sidebar
      note/new            →  /note/new
      note/[id]           →  /note/:id        (read)
      note/[id]/edit      →  /note/:id/edit   (autosave)
  features/               one folder per product feature
    landing/              hero.tsx (approved design) + sections.tsx
    auth/                 auth-provider, login-dialog, require-auth
    notes/                api, hooks, types, note-card, note-editor, overview, trash
  components/             shared UI (ui/, layout/, brand/)
  hooks/use-query-toggle.ts
  lib/                    api (fetch + Bearer token), supabase, utils
  styles/                 globals.css + themes.css (all colors, radius, fonts)
```

Rule of thumb: a route file only imports a component from `features/`.
Colors are never hardcoded in components, they come from `themes.css`.

## URL-driven UI (query state)

`useQueryToggle({ key })` keeps UI state in the URL, so the mobile Back button just works
and every state is a shareable link:

| URL                    | Effect                                        |
| ---------------------- | --------------------------------------------- |
| `/?login=1`            | login overlay (bottom sheet on mobile)        |
| `/?login=1&next=/note/new` | redirect there after sign in              |
| `/app?all=1&sort=title`| all notes, sorted                             |
| `/note/new?ui=discard` | "discard changes?" dialog                     |

Private pages redirect signed-out users to `/?login=1&next=<page>`.

## Design rules

- Angular, never pills: use `rounded-edge` (2px) and `rounded-panel` (4px).
- One font family: Geist (sans) + Geist Mono for small labels.
- Mobile first: bottom tab bar, bottom-sheet dialogs, safe-area padding.

## Not ported yet (from the Vite client)

Tasks, notifications, search, tags, profile (`/:username`), i18n (en/fr/mg),
about / pricing / contact pages, bulk selection + long press, pull to refresh, PWA, Vercel analytics.
