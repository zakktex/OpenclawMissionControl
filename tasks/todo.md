# Todo

## Phase 1: Foundation

- [x] Scaffold Next.js project + install all dependencies
- [x] Init shadcn/ui + add card, button, badge, separator, tooltip, scroll-area
- [x] Build Liquid Glass design system (globals.css, glass components)
- [x] Create app layout (root layout, top bar, tab nav, providers)
- [x] Define TypeScript types for gateway data
- [x] Create mock data + Zustand gateway store + demo mode
- [x] Build WebSocket connection hook with auto-reconnect
- [x] Build boot sequence animation (Framer Motion, 5-step staggered)
- [x] Build HUD panels (system status, agent cards, channels, quick status)
- [x] Wire up page.tsx (boot → HUD transition)
- [x] Verify: clean build, dev server, 200 response, no errors

## Phase 1.5: UI Overhaul

- [x] Replace horizontal tab nav with always-visible left sidebar
- [x] Create sidebar component (logo, nav items, gateway status)
- [x] Simplify top-bar (title only, status moved to sidebar)
- [x] Update layout to sidebar + content structure
- [x] Delete old tab-nav.tsx
- [x] Add OpenClaw logo asset (transparent PNG)
- [x] Build cinematic boot sequence (logo reveal + welcome + system lines)
- [x] Remove boot sequence (scrapped for now, will revisit later)
- [x] Refine glass CSS (brighter borders, more visible card edges)
- [x] Verify: clean build, sidebar renders, HUD layout correct

## Phase 2: Workshop & Agents

- [x] Install dependencies (dnd-kit, shadcn dialog/input/textarea/select/label)
- [x] Set up App Router routing (shared AppShell layout, /workshop route)
- [x] Update sidebar with next/link + usePathname routing, enable Workshop tab
- [x] Liquid glass styling on sidebar nav items
- [x] Create workshop types (Task, ApprovalItem, ActivityEvent)
- [x] Create mock workshop data (9 tasks, 2 approvals, 12 activity events)
- [x] Create workshop Zustand store with all actions
- [x] Build kanban board with dnd-kit drag-and-drop (3 columns)
- [x] Build task cards with priority badges, momentum/relevance scores
- [x] Build task create dialog (full form with sliders)
- [x] Build task detail dialog (markdown report, move/delete actions)
- [x] Build approval queue with approve/reject buttons
- [x] Build agent management section with start/stop, model badges
- [x] Build activity feed with color-coded event timeline
- [x] Wire up workshop page layout (kanban + activity sidebar)
- [x] Verify: clean build, routing works, drag-and-drop functional

## Completed

Phase 1 Foundation — all deliverables complete. 2026-03-20.
Phase 1.5 UI Overhaul — sidebar layout, boot sequence removed. 2026-03-20.
Phase 2 Workshop & Agents — kanban, approvals, agent mgmt, activity feed. 2026-03-20.

## Review — Session 1 (2026-03-20)

**What was done:**

- Full Phase 1 Foundation built from empty repo to working app
- CLAUDE.md setup walkthrough completed, GitHub repo created (zakktex/OpenclawMissionControl)
- Next.js 16 + Tailwind 4 + shadcn/ui scaffolded with all deps (zustand, react-query, framer-motion, recharts, react-markdown, lucide-react)
- Liquid Glass design system: CSS custom properties, glass/glow utilities, 5 reusable UI components (GlassPanel, GlassCard, StatusIndicator, SystemLabel, GlowText)
- Boot sequence: 5-step staggered Framer Motion animation with sessionStorage skip
- HUD: SystemStatusPanel, AgentCardGrid (5 agents), ChannelStatusPanel, QuickStatusPanel
- WebSocket hook with auto-reconnect + demo mode (NEXT_PUBLIC_DEMO_MODE=true)
- Build verified: clean `next build`, dev server 200 OK

## Review — Session 2 (2026-03-20)

**What was done:**

- UI overhaul based on user's Apple Liquid Glass video reference
- Replaced horizontal tab nav with always-visible left sidebar (240px, glass-lg, nav items with icons)
- Sidebar: OpenClaw logo + "Mission Control / by Zakk" + 7 nav items + gateway status at bottom
- Simplified top-bar to just title (status moved to sidebar)
- Added OpenClaw logo (red lobster) — processed with sharp to remove white background, saved as transparent PNG
- Built cinematic boot sequence with logo reveal, then scrapped it per user preference
- Refined glass CSS: bumped border opacity for more visible card edges
- Set up Cloudflare tunnel for remote viewing from other devices
- User confirmed HUD + sidebar layout looks good

**Outstanding:**

- All changes still uncommitted to git
- Boot sequence scrapped for now — may revisit with proper transparent logo later
- Logo transparency issue: Next.js `Image` component may convert PNG to lossy WebP, losing alpha — use native `<img>` for transparent PNGs
- Phase 2: Workshop & Agents (kanban, agent management, approval queue, activity feed)

**Next session:** Commit all code, then begin Phase 2.
