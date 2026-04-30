# process.md

## Design & Build Philosophy
Nilesh's process is fluid and context-driven — the right framework for
the right problem. He doesn't apply a fixed methodology but draws from
Double Diamond, Jobs-to-be-Done, and atomic design depending on the
project's maturity, team size, and constraints. The goal is always the
same: understand deeply, decide clearly, ship fast.

---

## Design Process (UX/UI Projects)

### 1. Discover
- Start with the business goal and work backwards to the user/business problem
- Conduct stakeholder interviews, competitive research, market research and gap analysis
- Shadow real users in live workflows when possible — not just interviews
- Capture friction points, not just feature requests

### 2. Define
- Synthesize findings into a clear problem statement
- Map findings and information architecture before any visual work
- Align on shared terminology with PMs and devs early to prevent
  handoff confusion later
- Use Jobs-to-be-Done to anchor design decisions in real user motivations

### 3. Design
- Start low-fidelity — flows and structure before visual polish
- Iterate in Figma with components built on atomic design principles
- Run design reviews and critiques early and often
- Design systems from day one — consistency is not a phase 2 concern

### 4. Validate
- Usability testing with real users (Maze, Lookback, UserTesting)
- Heuristic evaluations for quick internal gut-checks
- MS Clarity / Hotjar for post-launch behavior analysis
- Treat feedback as data, not opinion

### 5. Handoff & Iterate
- Document specs and interactions clearly in Notion
- Stay close to devs during implementation — nothing worse than
  a shipped product that doesn't match the design intent
- Measure outcomes against defined success metrics
- Iterate based on real usage, not assumptions

---

## Vibe Coding Process (AI-Assisted Product Building)

learnig from best non-technical founders and designer-builders shipping fast with AI tools.

### 1. Research & Ideation
- Collect competitor screenshots and reference UIs before writing
  a single line of prompt
- Identify the core problem in one sentence — if you can't, don't build yet
- Sketch flows or rough wireframes in Figma (or paper) to think
  through structure before prompting

### 2. Plan First (The Plan is the Product)
- Write a short PRD (Product Requirements Document) — problem,
  users, core flows, success criteria
- Break the build into vertical slices — one complete feature at a
  time, not all UI first
- Define what "done" looks like per feature before starting

### 3. Build with AI
- Use Cursor + Claude Code as the primary build environment
- Prompt with context — paste PRD, reference files, and
  screenshots directly into the AI
- Build incrementally: describe → generate → run → review → adjust
- Run multiple concerns in parallel when possible
  (planning agent + execution agent pattern)

### 4. Review & Refine
- Test every feature end-to-end before moving to the next
- Use the AI as a reviewer — ask it to critique its own output
  against your coding standards
- Keep the PRD and plan updated as a living document

### 5. Ship & Iterate
- Deploy early and often to Vercel — staging is not a blocker
- Measure usage, gather feedback, loop back to planning
- Treat each ship as a learning opportunity, not a final product

---

## Collaboration Style
- Prefers async-first communication with clear, documented decisions
- Brings devs and PMs into the design process early — not just
  at handoff
- Uses Miro for collaborative sprints and Notion for shared documentation
- Believes the best products come from designers who understand
  constraints and engineers who understand user intent
- Open, direct feedback culture — design reviews are for getting
  better, not for getting comfortable

---

## Always-On Principles
- Clarity over complexity — simple solutions that users actually
  understand beat clever ones they don't
- The object model matters more than the visual layer
- Ship something real, then make it good
- Design systems from day one — not as an afterthought
- The plan is the product — thorough planning makes execution
  almost mechanical