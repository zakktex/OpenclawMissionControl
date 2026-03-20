# Project Name
<!-- Replace with your project name -->

## ⚠️ FIRST SESSION SETUP
Before doing anything else, walk me through setting up this project file.
1. For fields that are pre-filled with defaults, read each one and ask me to confirm or change it.
2. For fields that are empty or contain placeholder text, ask me to fill them in.
3. Go one field at a time. Wait for my answer before moving to the next.
4. Once all fields are confirmed, write the final answers into this file and remove this setup section entirely.
5. Create a GitHub repo (github.com/zakktex/[project-name]), set it as the remote, and push the initial commit.
6. Then proceed with whatever I asked you to do.

## What this is
<!-- One paragraph description of the app and who it's for -->

## Tech stack
- Frontend: Next.js (with Tailwind CSS + shadcn/ui)
- Backend: Next.js API Routes
- Auth: Clerk
- Payments: Stripe
- Database: Supabase

## Core features
- Feature 1
- Feature 2
- Feature 3

## Current focus
<!-- What we're working on right now -->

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
