# case-studies.md

## Design Case Studies

---

### 1. Hotel Rennschuh — Booking Journey Redesign

**The Challenge:**
The hotel's website looked visually outdated and was failing to convert
visitors into direct bookings. The booking flow was unclear and not aligned
with how guests actually make decisions.

**My Approach:**
Conducted competitive research, market research, and gap analysis to
understand where the experience was breaking down. Translated booking data
and hotel business goals into a new navigation model and redesigned the
end-to-end booking journey.

**Key Design Decisions:**
- Simplified navigation to reduce friction in the path to booking
- Rebuilt visual language to match a 4-star hospitality standard
- Collaborated with hotel staff to ensure the design was operationally
  realistic

**Outcome:**
NPS scores consistently above 50. Project handed off to developers.
Extended into master's thesis on GDPR compliance and tracking tools.

**Note:** Full case study available as a private walkthrough on request.

---

### 2. LeadFlo — Sales Workflow Redesign

**The Challenge:**
BDRs were juggling 5 disconnected tools (Goldmine, RightLeads, execution
tools, and reporting) to launch a single campaign. This caused duplicate
records, inconsistent metrics, and constant context-switching. Analysts
were a bottleneck for every report request.

**My Approach:**
- Conducted 1:1s with each module owner (Campaigns, Reporting, Goldmine,
  RightLeads, Data Science) to map the full workflow
- Shadowed BDRs and analysts in live sessions to find real friction points
- Analyzed complex workflows to identify front-end simplification opportunities

**Key Design Decisions:**
- Unified all 5 tools into one cohesive workspace with a shared object model
- Built a modern UI that masked back-end complexity without ornamental noise
- Introduced template-first reporting with "explain this" nudges to reduce
  analyst dependency
- Delivered a 100+ component design system for consistent, scalable future
  work

**Outcome:**
- 35% faster end-to-end campaign setup
- 30% reduction in analyst-dependent report requests
- Increased self-serve reporting adoption
- Design system now supports faster feature shipping across all tools

**Key Learnings:**
- Getting the object model right (how leads, accounts, campaigns, and
  results connect) mattered more than visual changes
- Shadowing real users drove adoption more than stakeholder assumptions
- Run a pilot first — measure setup time and tool-switching before changing
  flows

**Link:** nileshdesign.framer.website/projects/leadflo

---

### 3. TAM Calculator — Market Sizing Tool

**The Challenge:**
PMs, RevOps, and Finance teams relied on complex, breakable Excel files
for TAM/SAM/SOM sizing. Numbers were hard to trust and even harder to
explain in stakeholder reviews. Free and paid tiers also felt disconnected.

**My Approach:**
- Stakeholder interviews with PMs, RevOps, and Finance to understand how
  they currently sized markets and where trust broke down
- Quick competitive market research on similar tools
- Synthesized insights and pinpointed critical prioritization areas
- Designed TAM, SAM, and Customer Fit as one connected system (not three
  separate experiences)
- Implemented MS Clarity for post-launch monitoring and iteration

**Key Design Decisions:**
- Show inputs and formulas clearly — transparency builds trust
- Agree on shared terminology with devs early to avoid handoff confusion
- Design free (TAM) and paid (SAM + Customer Fit) as a seamless upgrade
  path, not disconnected products

**Outcome:**
- Business leaders said numbers were "much easier to trust" in reviews
- Developers called the handoff "straightforward"
- Teams could compare TAM scenarios and share board-ready charts
- BDR teams no longer wrestled with spreadsheets for market sizing

**Key Learnings:**
- Clarity beats complexity — showing the math builds more trust than
  adding advanced controls
- Free and paid must feel like one system to avoid dead-ends at upgrade
- Analytics (MS Clarity) + stakeholder feedback beats guessing on
  what to iterate

**Link:** nileshdesign.framer.website/projects/tam-calculator

---

### 4. Gusto — Meal Planning App for Students

**The Challenge:**
International students in Germany face three recurring frictions: deciding
what to cook, staying on budget, and avoiding food waste. Existing apps
target families or fitness users and completely miss student realities —
shared kitchens, small storage, price sensitivity, and low mental load.

**My Approach:**
- Interviewed student cooks to validate pain points around deciding,
  budgeting, and cooking for one
- Used jobs-to-be-done framework to crystallize core flows
- Built a clear object model: User → Pantry → Plan → Recipe →
  Grocery List → Insights

**Key Design Decisions:**
- Pantry-first suggestions (cook what you have, not what's ideal)
- Budget-aware grocery lists with substitutions when items exceed price
  limits
- Cook Mode: step-at-a-time instructions with optional voice navigation
- Short onboarding that sets defaults based on budget, diet, and
  cooking confidence
- Mobile-first, short focused interactions for kitchen and supermarket
  contexts
- Celebrate small wins via lightweight insights

**Outcome:**
- Validated 3 core pain points: decision fatigue, budget management,
  food waste
- Defined clear product direction and prepared pilot with measurable
  success criteria
- Academic grade: 1.0 (highest possible in German grading)

**Key Learnings:**
- Tight persona + pantry-first approach beats trying to serve everyone
- Good IA should feel invisible — like plumbing that "just works"
- Real impact on waste and budget requires a diary + receipt study,
  not just interviews

**Link:** nileshdesign.framer.website/projects/gusto

---

## Vibe Coding Case Studies

---

### 5. nileshai.vercel.app — AI Portfolio Chatbot

**The Challenge:**
Standard portfolio sites are passive. Nilesh wanted visitors — recruiters,
collaborators, and curious strangers — to actively engage with his work
through conversation rather than scrolling.

**Approach:**
Designed and built an AI-powered terminal interface inspired by Alien
Isolation's aesthetic. The chatbot is powered by a knowledge base of
markdown files covering skills, experience, projects, and personality.
Features operator modes (Collaborator, etc.) and an exportable chat log.

**Stack:** Cursor, React, TypeScript, Vercel

**Key Decisions:**
- Terminal UI over standard chat to reflect personality and stand out
- Operator modes to tailor responses for different visitor types
- Knowledge base structured as markdown files for easy maintenance
  and precise AI retrieval

**Status:** Live — nileshai.vercel.app

---

### 6. Partypop — Party Planning App

**The Challenge:**
Busy parents organizing kids' parties juggle too many moving parts —
guest lists, themes, vendors, timelines — with no dedicated tool built
for their specific context.

**Approach:**
Designed and built end-to-end as a solo vibe coding project using
AI-assisted tools. Focused on reducing planning overwhelm through
a simple, guided flow.

**Stack:** Cursor, Claude Code, Convex, Clerk (auth), GitHub, Vercel

**Status:** In progress
