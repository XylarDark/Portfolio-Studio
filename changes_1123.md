# Portfolio draft changes — 23 November 2026

**Status:** Draft only. The live site was not edited, and nothing was committed or pushed. This folder is a read-only clone of https://github.com/XylarDark/Portfolio-Studio (default branch, depth 1) plus this note and a suggested résumé PDF.

Replacement wording below is reused from `/workspace/marketing/portfolio-site-plan.md` §§3b–3e (Marketing's proposed public copy). Apply it in `src/lib/publicPortfolio.ts` and the Overview chrome in `src/pages/PublicPortfolioPage.tsx`. Do not add a DreamFlow repo link.

**Naming conflict to confirm before publish:** today's public-copy rules list HomeWorld as an internal name. Marketing's plan still keeps a public HomeWorld game card and key art. The copy below follows the plan. Local job materials (résumé, proposals, applications) use “a private Unreal Engine 5.8 / C++ game” and do not name HomeWorld. Luke and Marketing should pick one public name.

## 1. Links

In `src/lib/publicPortfolio.ts` (profile / contact) and Overview / Contact in `src/pages/PublicPortfolioPage.tsx`:

- Add **DreamStead** → https://dreamstead.ca (hire / studio). The site is live.
- Add **DreamFlow** (experience page, not a repo) → https://dreamstead.ca/dreamflow on the DreamFlow card meta line.
- Keep **Download résumé** at `/resumes/luke-thompson-gamedev.pdf` (replace the file; do not change the path).
- Keep Play Shift and the Portfolio Studio live site. Marketing recommends dropping the “Source on GitHub” anchors for Shift and Portfolio Studio (`https://github.com/XylarDark/ShiftGame`, `https://github.com/XylarDark/Portfolio-Studio`).
- Personal GitHub `https://github.com/XylarDark` is in the seed profile. Marketing asked Luke whether it stays.
- Remove any `https://github.com/DreamStead/MCPTestBridge` link. It is in `src/lib/pitchNov18.ts` (employer-tailored pitch). Scrub that page if it is still reachable.

Suggested Overview CTAs, in order: Hire me via DreamStead · View projects · Download résumé · Play Shift.

## 2. Overview headline and subline

**Headline (unchanged):** Tools Engineer (AI & Games)

**Replace the current lede** (it still names Shipper-style metrics and “since 15 November”) **with:**

> I design tools, agent harnesses, and gameplay systems. I built and run my own agentic harness, DreamFlow: every change is a small pull request, tests are written first and must fail before the code is written, and CI must pass before a change merges. Since February 2026 I have also been developing HomeWorld, a private Unreal Engine 5.8 / C++ game. I shipped Shift, a playable Phaser 3 shop-and-delivery game. Earlier: game UI/UX in C# at OutFusion (2022), C++ ECU firmware at TruckSail (2020–21), and software development and QA at Evenica (2018–19). Open to remote Unreal and tools work, or hybrid / on-site in the GTA–Hamilton area.

Also replace the page meta description in `PublicPortfolioPage.tsx` (it currently names HomeWorld and Tether in the same breath as DreamFlow internals).

**Hero image:** use existing HomeWorld key art (night or dusk homestead), with a real alt and a caption in this spirit: “Key art for HomeWorld. This is concept art, not a gameplay capture.” Do not use a greybox capture. (Subject to the naming confirmation above.)

## 3. DreamFlow card

**Title:** DreamFlow — agentic dev harness I built and run

**Meta:** Nov 2026 – present · Independent (solo) · Python · [dreamstead.ca/dreamflow](https://dreamstead.ca/dreamflow) · private repository, walkthrough on request

Drop “MIT licence.”

**Summary:**

> DreamFlow is an agentic development harness I built and run for my own work. It is not a product for sale, and it is not how I deliver client Unreal work today.
>
> Ideas become small pull requests. Tests are written first and must fail before the code is written. A change merges only when CI passes. I treat model output as a guess, never as proof.
>
> I can walk through the work on request.

**Bullets:**

- I use it on my own codebase: each change is a small pull request, with tests frozen before the code is written, and a CI gate before merge.
- I built it to direct coding agents without taking “done” at their word. The harness is how I work, not something a client installs.
- A walkthrough is available on request. There is no public repository.

**Remove from the current card:** “low-bug”; Lane Pump; Shipper; 312/340 (and the older 128/144); 62-minute median; last-50 CI; sha256 / 5-file / 12,288-byte caps; five-guard / trifecta / flow meter; Grok / DeepSeek / model routing; “queue doctor”; the Lane Pump diagram caption that cites the private repo and “drawn from the repo on 21 November 2026.” Keep a simple diagram only if the caption does not cite the repo or a measured date.

## 4. Other cards and the Tools tab

- **HomeWorld game card:** keep, lightly reword, per the plan (gameplay, GAS, inventory, homestead-to-planetoid, Chapter 1 feature walk, play-in-editor tests, 5 km-radius world; private, walkthrough on request; no repo link; key art labelled as concept art). Drop the pointer into Tools that names the retired harness. Pending the naming confirmation above.
- **Cut** the “DreamStead — earlier solo-dev automation harness” card (and `public/media/dreamstead-loop.svg` if nothing else needs it). If a mention is useful, one clause under DreamFlow is enough: “It replaced an earlier harness of mine in November 2026.”
- **Drop** the Tether / phone companion-app card (and `public/media/tether-flow.svg` if unused). That work is parked.
- **Shift** and **Portfolio Studio:** keep as shipped public work. Prefer dropping “Source on GitHub.”
- **Tools tab** (`src/lib/toolingShowcase.ts`): shorten to results-only. Cut file names, `/Game/...` paths, script names, PR counts, take-rate percentages, and retired-harness / preference-engine write-ups.
- **Experience, education, delivery-driver line:** keep as they are. Do not invent duties. The driver line stays on the portfolio résumé only, not on dreamstead.ca.

## 5. “Hire me via DreamStead” block

Add on Overview and repeat on Contact (copy from the plan):

> **Hire me via DreamStead**
>
> For Unreal Engine contract work, hire me through DreamStead, my studio. Work is billed at CA$85/hour, or US$60/hour for US clients. Every change is a small pull request, tests are written first and must fail before the code is written, and CI must pass before a change merges.
>
> Fixed-price tooling features are coming later. That offer is not open yet.

**Button:** Hire me via DreamStead → https://dreamstead.ca

Marketing still has an open question for Luke on whether those rates should appear on the public portfolio.

## 6. Résumé PDF

Replace `public/resumes/luke-thompson-gamedev.pdf` in place (same path) with the cleaned one-page file:

`/workspace/portfolio-draft/suggested/luke-thompson-gamedev.pdf`

(Source: `/workspace/resume_gamedev.pdf`, regenerated 23 November 2026.) It uses the same public-safe DreamFlow wording, links to https://dreamstead.ca and https://dreamstead.ca/dreamflow, describes the Unreal game without internal harness names, and drops the phone-app section. It does not name HomeWorld, matching the local job materials, not the plan's game-card title.

`public/resumes/luke-thompson.pdf` is the older general résumé. Marketing asked whether it should stay listed. Leave it until Luke confirms.

## 7. Employer-tailored pages

If pages fed by `src/lib/pitchNov12.ts` through `pitchNov19.ts` (and `toolingShowcase.ts`) are still public, scrub them in the same pass: no run-log numbers, no “low-bug,” no internal names, and remove the MCPTestBridge private GitHub link in `pitchNov18.ts`.
