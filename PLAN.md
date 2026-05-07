# Nae Hamao — Portfolio Rebuild Plan

> **Read this first if you are Claude Code starting a new session in this project.**
> This document is the single source of truth for what we're building, why, and what's done.
> Update the "Status" section at the bottom as you finish steps.

---

## TL;DR for a fresh Claude Code session

You are helping Nae Hamao rebuild her portfolio site. The old site is at
`https://hamawoo78.github.io/Nae-Hamao-Website/index.html` and it works but looks generic.
The new version is being built in this folder using Next.js + Tailwind + shadcn/ui,
with the **ui-ux-pro-max skill** (already installed at `.claude/skills/ui-ux-pro-max/`)
driving design decisions, and **components from 21st.dev** as building blocks.

Direction: **Bold & creative** — willing to take visual risk, but use the skill's
anti-pattern rules as guardrails. NOT another dark-mode + neon-purple dev template.

Deployment target: **Vercel** (free, easy custom domain later).

Before doing anything: check the "Status" section at the bottom of this file to see
what's already done and what's next.

---

## About Nae (use this for any copywriting / design decisions)

- **Role:** Software Developer
- **Specializes in:** Python-based automation, API integration, full-stack web dev,
  SQL databases on Azure
- **Most recent role:** Internal Software Developer at Dental Professionals,
  Bellevue WA (Apr 2024 – Aug 2025)
- **Earlier career:** Event Organizer at Shibataya Liquor Store, Nakano Tokyo
  (Apr 2017 – Jul 2019) — career-changer story
- **Education:**
  - Bellevue College — Software Development AAS-T (2022–2024)
  - Tokyo University of Agriculture — Bachelor of Bio-Science in Fermentation
    Science (2013–2017)
- **Skills shown on current site:** Python, HTML, CSS, Java, SQL, Django, Flask
- **Differentiators (lean into these):**
  - Cross-cultural: Japan ↔ US, bilingual
  - Career changer: bio-science + hospitality → software, brings perspective
    most CS-only devs don't have
  - Real work experience streamlining internal tooling at a real company,
    not just bootcamp projects
- **LinkedIn:** https://www.linkedin.com/in/nae-hamao/
- **Resume PDF:** lives in `/static/` on the old site

---

## Why we're rebuilding (problems with current site)

1. Visual identity is generic — feels like a default template, not memorable
2. Skills section is a raw logo grid (every junior portfolio does this; recruiters skim past)
3. Hero is text-only, no hook, doesn't show personality
4. No motion or micro-interactions — feels static
5. Star icons as section dividers feel dated
6. Story (Japan → US, bio-sci → software) is buried in resume, not surfaced visually

The bones are good (hierarchy is sensible, content is real). We're keeping the
information architecture and rebuilding the surface.

---

## Stack & tooling decisions (already locked in)

- **Framework:** Next.js 14 App Router, TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui as base, 21st.dev for higher-level blocks
- **Design intelligence:** ui-ux-pro-max skill (in `.claude/skills/`)
- **Deployment:** Vercel
- **Repo:** keep code local for now, don't push to production. Old GitHub Pages
  site stays live until new one is ready to swap.

User preference: **Autonomously develop and test in safe non-prod environments.
Never make changes to production environments or commit any code without asking.**

---

## The Plan — phases

### Phase 0: Setup (do this once, in terminal)

```bash
# from inside website-updated/
cd website-updated

# 1. Extract just the skill from the cloned repo
mkdir -p .claude/skills
cp -r ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max .claude/skills/

# 2. Verify skill landed correctly
ls .claude/skills/ui-ux-pro-max
# expect to see: SKILL.md, scripts/, data/

# 3. Confirm Python 3 is installed (skill needs it for search.py)
python3 --version
# if missing on macOS: brew install python3

# 4. Delete the cloned repo — only the skill folder is needed
rm -rf ui-ux-pro-max-skill

# 5. Save this PLAN.md to the project root (you're doing that now)

# 6. Scaffold Next.js into the (now mostly empty) folder
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
# answer "yes" when it warns about non-empty directory — .claude/ is safe

# 7. Add shadcn/ui
npx shadcn@latest init
# pick: Default style, Slate base color, CSS variables = yes

# 8. Verify it runs
npm run dev
# open http://localhost:3000 — should see Next.js welcome page
# Ctrl+C to stop

# 9. Initialize git locally (do NOT push yet)
git init
git add .
git commit -m "Initial Next.js scaffold with ui-ux-pro-max skill and PLAN.md"
```

### Phase 1: Generate the design system (in Claude Code)

Open the `website-updated` folder in Claude Code and run this prompt:

> Use the ui-ux-pro-max skill to generate and persist a design system. Run
> `python3 .claude/skills/ui-ux-pro-max/scripts/search.py` with the
> `--design-system --persist` flags, project name "Nae Hamao Portfolio".
>
> **Context:**
> - Personal portfolio for software developer Nae Hamao
> - Specialties: Python automation, API integration, full-stack, SQL/Azure
> - Background: Japan ↔ US, career changer (bio-science + hospitality → software)
> - Tone: bold & creative, willing to take visual risk, modern, memorable
> - Avoid: dark mode + neon purple dev template cliché, AI-purple gradients,
>   matrix rain, generic glassmorphism
> - Stack: Next.js 14 App Router, TypeScript, Tailwind, shadcn/ui
>
> Persist output to `design-system/MASTER.md`. After generating, summarize what
> you picked and the anti-patterns you're avoiding. **Do not write any component
> code yet** — design system first.

**Acceptance criteria for Phase 1:**
- [x] `design-system/nae-hamao-portfolio/MASTER.md` exists *(skill nests by
      project name; not the bare path PLAN.md anticipated)*
- [x] It includes: color palette, typography pairing, layout pattern, motion
      guidelines, anti-patterns list
- [ ] User has reviewed and approved before moving to Phase 2

### Phase 2: Apply design tokens to the project

Once `MASTER.md` exists and is approved:

1. Translate the palette into `tailwind.config.ts` extended theme
2. Update `app/globals.css` with CSS variables for colors + base typography
3. Add Google Fonts links to `app/layout.tsx` for the chosen typography pairing
4. Replace shadcn/ui's default Slate tokens with the skill's chosen palette
5. Build a single test page showing each token (color swatches, type scale)
   to visually confirm the system before building real pages

**Acceptance criteria for Phase 2:**
- [x] Tailwind theme matches MASTER.md *(tokens live in `app/globals.css`
      `@theme` since Tailwind v4 has no `tailwind.config.ts`)*
- [x] Test page renders showing the design system applied *(`/preview`
      route, returns 200, references all tokens)*
- [ ] User has visually approved the look before moving to Phase 3

### Phase 3: Pick 21st.dev components

With the design system locked, pick components that match. Some are already
chosen (locked in below), others to be selected during this phase.

#### Components — locked in

**1. Gravity (matter-js physics) — for the Skills section** ✅
- Source: 21st.dev component "gravity"
- File: `components/ui/gravity.tsx`
- Dependencies: `lodash`, `matter-js`, `poly-decomp`, `svg-path-commander`
- Use case: Replace the current logo grid with draggable physics pills labeled
  with skills (Python, Django, Flask, SQL, Azure, API design, etc.)
- Why: Interactive moment that recruiters spend 5+ seconds with instead of
  skimming logos. Plays into the bold + technical-but-playful angle.
- Adaptation needed:
  - Swap demo's hardcoded colors (`#0015ff`, `#E794DA`, `#1f464d`, `#ff5941`,
    `#ffd726`) for design-system palette
  - Replace `font-calendas` and `font-azeretMono` with whatever typography
    the skill picked (or wire those fonts up if you like them)
  - Swap demo labels ("react", "typescript", "motion", "tailwind", "drei",
    "matter-js") for Nae's actual skills
- Mobile: Test touch dragging carefully, may need `touchAction: none` on
  the container

**2. Parallax Floating (motion) — for the homepage Hero** ✅
- Source: 21st.dev component "parallax-floating"
- Files:
  - `components/ui/parallax-floating.tsx`
  - `hooks/use-mouse-position-ref.ts` (custom hook the component depends on)
- Dependencies: `motion` (the new package, NOT `framer-motion`)
- Use case: Hero section. Floating images scattered around the page drift
  subtly with mouse position. Centered overlay shows "Nae Hamao" + hook
  one-liner + primary CTA ("View Projects" or "Get in touch")
- Why this beats the 3D gallery:
  - ~30kb vs ~500kb+ — homepage stays Lighthouse-fast
  - SSR-compatible, no `dynamic` import needed
  - Touch events built in, mobile feels native
  - Ambient/passive — doesn't demand interaction, lets content lead
- Adaptation needed:
  - Replace demo's "fancy." / "Download" with "Nae Hamao" + hook one-liner
    + real CTA button
  - Background: demo uses `bg-black`. Match design-system palette instead.
  - Image grid positions: keep the asymmetric layout (top-left, mid-right,
    bottom-center, etc.) — that's what makes it feel intentional vs random
  - Image count: 6–10 images, varying sizes. Demo uses 8.
  - Stagger animation timing on image fade-in is good — keep it
- Open questions before building:
  - **What images?** 6–10 cohesive shots. Best mix: personal (Japan/US),
    abstract textures, work-adjacent. Stock OK to start, swap later.
  - **Hero hook copy?** What's the one-liner under "Nae Hamao"?
    Not just "Software Developer" — see Open Questions section.

#### Components — still to find on 21st.dev

For each, paste into Claude Code and ask:
> Adapt this component to use our design system. Read `design-system/MASTER.md`
> and rewrite the Tailwind classes / tokens to match. Keep the structure but
> replace colors, typography, spacing.

- **Bento grid or project showcase** — replaces the current "Core Projects"
  section. Should accommodate 4–8 projects with thumbnails + brief descriptions
- **Experience timeline** — better than the current bullet list. Should show
  outcomes ("cut workflow from X to Y") not just dates and titles
- **Contact CTA / footer** — strong end note, LinkedIn + email

(Hero is covered by Parallax Floating above — no separate hero component needed)

**Acceptance criteria for Phase 3:**
- [ ] Gravity installed, dependencies added, demo working with placeholder labels
- [ ] Gravity restyled to design-system colors and typography
- [ ] Parallax Floating installed (deps: `motion`)
- [ ] `hooks/use-mouse-position-ref.ts` created
- [ ] Parallax Floating restyled — bg color matches design system, copy
      replaced with "Nae Hamao" + hook + CTA
- [ ] Hero images sourced (personal or curated stock)
- [ ] Project showcase component selected and restyled
- [ ] Experience timeline component selected and restyled
- [ ] Contact/footer component selected and restyled
- [ ] No raw 21st.dev colors/fonts remain anywhere

### Phase 4: Build the actual pages with real content

Pull content from the old site:
- Old site URL: https://hamawoo78.github.io/Nae-Hamao-Website/index.html
- Projects page: https://hamawoo78.github.io/Nae-Hamao-Website/template/projects.html
- Resume PDF: from `/static/` on old site (may need to re-host or link)

Pages to build:
1. `/` (home) — **Hero (Parallax Floating)** → Projects → Experience →
   **Skills (Gravity)** → Contact
2. `/projects` — full project list (port from old site)
3. (optional) `/about` — expand the cross-cultural story if Nae wants a
   dedicated narrative page. Not required.

Improvements to make over the old site:
- Hero: replaced with Parallax Floating (locked in Phase 3). Centered text:
  "Nae Hamao" + hook one-liner + primary CTA. Floating images behind tell
  the story visually. Hook should NOT be just "Software Developer" — lean
  into Japan↔US, career-changer, or specific outcome metric
- Skills: replaced with Gravity physics component (locked in Phase 3).
  Pills for Python, Django, Flask, SQL, Azure, API design, plus 1–2 more
  from Nae's actual stack. Consider grouping or color-coding by category.
- Experience: timeline with real outcomes, not just dates and titles
- Add a clear "What I'm looking for next" section if Nae is job hunting

**Acceptance criteria for Phase 4:**
- [ ] All sections from old site are present and improved
- [ ] Real content, no lorem ipsum
- [ ] Mobile responsive (test at 375px, 768px, 1024px, 1440px)
- [ ] Resume PDF accessible
- [ ] LinkedIn link works
- [ ] Lighthouse score ≥ 90 on Performance + Accessibility

### Phase 5: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy preview (free, no commitment)
vercel

# Once happy with preview URL, promote to production
vercel --prod
```

Old GitHub Pages site stays live until Nae confirms the Vercel version is ready
to take over. Then either:
- Point a custom domain at Vercel, OR
- Update the GitHub Pages site to redirect to the Vercel URL

**Acceptance criteria for Phase 5:**
- [ ] Vercel preview URL works
- [ ] Nae has reviewed on real devices (phone, laptop)
- [ ] Production URL decided (Vercel default vs custom domain)
- [ ] Old site has redirect or has been updated

---

## How to use the ui-ux-pro-max skill (cheat sheet)

The skill lives at `.claude/skills/ui-ux-pro-max/`. To use it directly:

```bash
# Generate a full design system, ASCII output
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "portfolio developer" \
  --design-system -p "Nae Hamao Portfolio"

# Same, but save it to design-system/MASTER.md
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "portfolio developer" \
  --design-system --persist -p "Nae Hamao Portfolio"

# Page-specific override (for, e.g., the projects page)
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "portfolio developer" \
  --design-system --persist -p "Nae Hamao Portfolio" --page "projects"

# Domain-specific lookups
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "bento grid" --domain style
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "elegant serif" --domain typography
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "developer portfolio" --domain palette
```

When working in Claude Code, you usually don't need to invoke it manually —
the skill auto-activates on UI/UX requests. Just reference `MASTER.md` in
your prompts so it stays consistent.

---

## Guardrails — things to avoid

From the "bold & creative" direction, the most likely failure modes:

- **Illegibility** — bold typography that no one can read. Always keep body
  text WCAG AA contrast (4.5:1) and at least 16px.
- **Motion overload** — fancy animations that distract from content. Respect
  `prefers-reduced-motion`. Hero animation is fine; every section animating
  on scroll is too much.
- **Dev-portfolio clichés to skip:** matrix rain, "hacker terminal" intros,
  particle backgrounds, neon-purple gradients, glitch effects, dark mode by
  default with no light option.
- **Placeholder content** — never ship lorem ipsum. If real content isn't
  ready, leave the section out.
- **Over-engineering** — this is a static portfolio site. No need for a CMS,
  database, auth, or backend API. Markdown files or hardcoded content is fine.

---

## Open questions — resolve before or during the relevant phase

These are decisions Nae punted on. Don't block on them — note them, keep
moving on what's clear, and revisit when relevant.

- **Hero images for Parallax Floating** (needed in Phase 3):
  - 6–10 images, varying sizes, asymmetric placement
  - Best mix: 2–3 personal/Japan, 2–3 PNW/US, 2–3 abstract textures, 1–2
    work-adjacent. Or whatever feels cohesive to Nae.
  - Stock OK to start (Unsplash matched to design-system palette), can
    swap to personal photos later
- **Hero hook copy** (needed in Phase 3 / Phase 4):
  - What's the one-liner under "Nae Hamao"?
  - "Software Developer" alone is too generic
  - Options: lean into Japan→US story, a specific outcome metric, or
    a personality angle. Needs Nae's input.
- **Skills list for Gravity pills** (needed in Phase 3):
  - Old site shows: Python, HTML, CSS, Java, SQL, Django, Flask
  - Should also include: Azure, API integration, automation
  - How many total? 7–10 feels right; fewer reads sparse, more gets cluttered
    in the physics simulation.
- **Custom domain?** (needed in Phase 5):
  - Stick with `nae-hamao.vercel.app` or buy a domain like `naehamao.com`?
- **Job hunting framing?**
  - Old site doesn't say. If actively looking, add a clear "open to work"
    indicator. If happy where things are, skip.
- **Optional `/about` page?**
  - With Parallax in the hero, an `/about` page is no longer required for
    storytelling. Decide later whether the cross-cultural narrative deserves
    its own dedicated page.

---

## Status — update this as you go

> When picking up the project, check this section first.

- [x] Phase 0: Setup
  - [x] Skill extracted to `.claude/skills/ui-ux-pro-max/`
  - [x] Cloned repo deleted
  - [x] Python 3 confirmed (3.13.13)
  - [x] Next.js scaffolded (Next 15 + Tailwind v4 + App Router + TS, no src dir, alias `@/*`)
  - [x] shadcn/ui initialized (preset `base-nova`, CSS variables on)
  - [x] Local dev server runs (http://localhost:3000 returned HTTP 200)
  - [x] Git initialized locally (auto-init by create-next-app; initial commit `0f32144`)
- [ ] Phase 1: Design system generated and approved
- [ ] Phase 2: Tokens applied to project
- [ ] Phase 3: 21st.dev components picked and restyled
  - [x] Gravity installed for Skills section *(at `components/fancy/physics/gravity.tsx` — registry default, not `components/ui/gravity.tsx` as plan said)*
  - [x] Gravity restyled to design-system tokens *(brutalist pills: thick black border + offset shadow + per-pill rotation)*
  - [x] Parallax Floating installed for Hero *(at `components/fancy/image/parallax-floating.tsx`)*
  - [x] `hooks/use-mouse-position-ref.ts` created
  - [x] Parallax Floating restyled (bg, copy, CTA) *(real one-liner + two CTAs in)*
  - [x] Hero images sourced *(decision: keep solid colored brutalist blocks; real photos can swap in during Phase 4)*
  - [x] Hero hook one-liner *("Software developer. Python, APIs, Azure SQL." / "Bellevue, WA — by way of Tokyo and a fermentation lab.")*
  - [x] Final skill list for Gravity pills *(Python · Django · Flask · SQL · Azure · REST APIs · Automation · Pandas)*
  - [x] Project showcase component *(custom brutalist bento at `/preview/projects` — 21st.dev components add nothing once stripped to brutalism, so built directly. 6 cards, varied col/row span, real stack tags as outline pills, ArrowUpRight from lucide.)*
  - [x] Experience timeline component *(custom brutalist timeline at `/preview/timeline` — 4 real career stages, diamond markers on a thick `var(--ink)` axis, alternating rotated cards. Outcome lines flagged as TODO for Phase 4.)*
  - [x] Contact/footer component *(custom brutalist contact section at `/preview/contact` — three big link cards (Email/LinkedIn/GitHub) with the press effect, foreground-color footer strip. Email is `mailto:hello@example.com` placeholder.)*
- [x] Phase 4: Pages built with real content
  - [x] Sections extracted into reusable components at `components/sections/*` (hero, projects-home, projects-list, timeline, skills, contact)
  - [x] Root home page composes Hero → Projects → Experience → Skills → Contact with anchor IDs wired to hero CTAs
  - [x] `/projects` route — full project list (4 real cards, 2-col brutalist grid, back-home link, contact section reused)
  - [x] Resume PDF hosted locally at `public/resume.pdf` (downloaded from old GitHub Pages site, 291 KB) — linked from contact section
  - [x] Email placeholder removed; contact links are LinkedIn / GitHub / Resume PDF
  - [x] Production build passes (`npm run build` — TypeScript clean, all 9 routes prerendered)
  - [x] **Real project content from Nae:** 4 cards — Hourly Data Integration & Reporting (Dental Professionals), Contract Extraction Utility (Toyota Tsusho), Interview Tracker (personal Django + OpenAI app, links to GitHub repo), Django on EC2 (AWS technical test). Cards are text-only, no broken demo links, GitHub link only on the personal project that has a public repo.
  - [x] **Real timeline content:** 6 stages — Toyota Tsusho Recruiter (Feb 2026 – present), Dental Professionals Database Developer Intern, BCSEO Event Organizer (Aug 2023 – Jun 2024), Bellevue College AAS-T, Shibataya Liquor Store, Tokyo Univ. of Agriculture. All bullets are Nae's real resume content.
  - [ ] Mobile responsive pass at 375 / 768 / 1024 / 1440 (build is responsive by design but needs human eyes — Nae's task)
  - [ ] Lighthouse score ≥ 90 on Performance + Accessibility (run after deploy)
- [ ] Phase 5: Deployed to Vercel

**Last updated:** 2026-05-06
**Last session notes:** Phase 4 substantively done. Real content for all 4 project cards and 6 timeline stages came from Nae directly during the session: the Dental Professionals project (`hour-a-day manual process eliminated`) is now phrased honestly to cover both API integrations and authenticated HTTP scraping for vendors without an API. The Toyota Tsusho recruiter role is now the most recent timeline stage; positioning is still "software developer portfolio, recruiter on the side." Interview Tracker links to https://github.com/hamawoo78/interview-tracker — Django on EC2 ships without a link (no public repo found). Lucide-react dropped its brand-icon exports (e.g. `Github`); GitHub links use plain text `GitHub →` inside a brutalist underlined mono-text button. Outstanding before deploy: mobile sanity check at the four breakpoints (Nae to do in browser), then Phase 5 Vercel deploy.
