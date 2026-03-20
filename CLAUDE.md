# Openclaw Mission Control

## What this is

OpenClaw Mission Control — a Stark-inspired command center for managing an AI agent team, with client memory, task orchestration, usage tracking, and autonomous workflows built on OpenClaw's multi-agent architecture.

## Tech stack

- Frontend: Next.js + React
- Components: shadcn/ui (structural) + custom Liquid Glass system (visual)
- Styling: Tailwind CSS
- State: React Query + Zustand
- Data: WebSocket to OpenClaw gateway + REST API wrapping CLI commands
- Charts: Recharts
- Markdown: react-markdown
- Database: None (flat markdown files on disk)

## Core features

- Mission Control HUD with Liquid Glass UI and Jarvis-style boot sequence
- Multi-agent management (custom + GitHub import with auto-merge)
- Client CRM with per-client memory, document digestion, and timeline
- Kanban workshop with momentum/relevance ranking and approval queue
- Four-tier memory system with self-improvement loop per agent
- Token-efficient scoped context loading (tag-based, never auto-load)
- AI usage tracker with model routing and cost alerts
- Cron job scheduler and Twitter/X intelligence feed
- Three-layer guardrail system with confirmation-before-action enforcement

## Current focus

Phase 1: Foundation — Next.js + Tailwind project setup, Liquid Glass design system, WebSocket connection to OpenClaw gateway, boot sequence animation, and system overview panel (agent cards, gateway status, channel status). Get something visual and functional on screen before building the Workshop, Clients, or any other tabs.

---

## Workflow Orchestration

### 1. Plan Mode Default

- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately — don't keep pushing
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity

### 2. Subagent Strategy

- Use subagents liberally to keep main context window clean
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution

### 3. Self-Improvement Loop

- After ANY correction from the user: update `tasks/lessons.md` with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review `tasks/lessons.md` at session start for relevant project

### 4. Verification Before Done

- Never mark a task complete without proving it works
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"
- Run tests, check logs, demonstrate correctness

### 5. Demand Elegance (Balanced)

- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes — don't over-engineer
- Challenge your own work before presenting it

### 6. Autonomous Bug Fixing

- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing tests — then resolve them
- Zero context switching required from the user
- Go fix failing CI tests without being told how

---

## Task Management

1. **Plan First**: Write plan to `tasks/todo.md` with checkable items
2. **Verify Plan**: Check in before starting implementation
3. **Track Progress**: Mark items complete as you go
4. **Explain Changes**: High-level summary at each step
5. **Document Results**: Add review section to `tasks/todo.md`
6. **Capture Lessons**: Update `tasks/lessons.md` after corrections

---

## Core Principles

- **Simplicity First**: Make every change as simple as possible. Impact minimal code.
- **No Laziness**: Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs.
