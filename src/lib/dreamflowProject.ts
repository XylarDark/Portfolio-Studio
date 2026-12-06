/**
 * Drop-in draft for Luke Thompson's public portfolio (XylarDark/Portfolio-Studio).
 * Replaces the DREAMFLOW_PROJECT export in src/lib/publicPortfolio.ts.
 *
 * Draft only. Do not commit, push, or publish until Luke approves.
 *
 * New media (copy into the site's public/media/):
 *   /media/dreamflow-banner-1280x640.png  (and .jpg sibling)
 *   /media/dreamflow-demo-placeholder.webp (and .jpg sibling)
 * Replacement six-steps art (the old dreamflow-six-steps.* still says five files
 * and parallel drafts; do not reuse it):
 *   /media/dreamflow-six-steps-v2.webp (and .jpg sibling)
 */
import type { PitchFigure, PitchProject } from './pitches'

/**
 * One-line, outcome-level message for employers.
 * The same sentence can run on Portfolio Studio and on dreamstead.ca.
 * Aligned with Marketing's hero: "Keep coding agents honest."
 * and subhead: treat what a model writes as a guess, not as proof.
 */
export const DREAMFLOW_ONE_LINER =
  'DreamStead’s DreamFlow keeps coding agents honest by treating what a model writes as a guess, not as proof.'

/**
 * Planned demo slot. The recording is not published yet.
 * Source: /workspace/dreamflow-v1-showcase/docs/demo/DEMO_SCRIPT.md
 * (a two-minute walkthrough of one already-merged change, from the issue
 * to the merge, replayed from public history). Do not add a video `src`
 * until a recording is approved. Replace DREAMFLOW_DEMO_FIGURE when it is.
 */
export const DREAMFLOW_DEMO_PLACEHOLDER = {
  status: 'not-recorded' as const,
  title: 'Two-minute demo',
  caption:
    'One already-merged change, from the issue to the merge. Recording not yet published.',
}

export const DREAMFLOW_BANNER_FIGURE: PitchFigure = {
  src: '/media/dreamflow-banner-1280x640.png',
  fallbackSrc: '/media/dreamflow-banner-1280x640.jpg',
  alt: 'DreamStead mark: cupped hands holding a small house under a crescent moon, beside the words DreamStead, powered by DreamFlow.',
  caption: 'DreamStead, powered by DreamFlow.',
  // 'diagram' not 'keyart': the site renders keyart as a 2:3 portrait crop, and this banner is 2:1 landscape.
  kind: 'diagram',
}

export const DREAMFLOW_DIAGRAM_FIGURE: PitchFigure = {
  src: '/media/dreamflow-six-steps-v2.webp',
  fallbackSrc: '/media/dreamflow-six-steps-v2.jpg',
  alt: 'Diagram of six steps from a work item to a merge: an issue, a short plan of at most four files with a test that must fail first, a build, the automatic checks, a person’s approval, then the merge.',
  caption:
    'One path from a work item to a merge: a short plan of at most four files, a test that must fail first, a build, the checks, then a person’s approval before the merge.',
  kind: 'diagram',
}

export const DREAMFLOW_DEMO_FIGURE: PitchFigure = {
  src: '/media/dreamflow-demo-placeholder.webp',
  fallbackSrc: '/media/dreamflow-demo-placeholder.jpg',
  alt: 'Placeholder for a two-minute DreamFlow demo. The recording is not yet published.',
  caption:
    'Placeholder — two-minute demo not yet published. The planned recording follows one already-merged change from the issue to the merge.',
  kind: 'screenshot',
}

export const DREAMFLOW_FIGURES: PitchFigure[] = [
  DREAMFLOW_BANNER_FIGURE,
  DREAMFLOW_DIAGRAM_FIGURE,
  DREAMFLOW_DEMO_FIGURE,
]

export const DREAMFLOW_PROJECT: PitchProject = {
  title: 'DreamStead’s DreamFlow',
  meta: 'Nov 2026 – present · Independent (solo) · Python · Version 0.1.0',
  summary:
    'DreamStead’s DreamFlow keeps coding agents honest by treating what a model writes as a guess, not as proof. I designed, built and run it with AI coding agents so an idea becomes small, tested changes that match what was meant. The useful claim is narrower than how busy the repo looks: every change arrives with tests written first, nothing merges until the required checks pass and a person approves it, and agents are blocked from quietly weakening a test to force a pass.',
  bullets: [
    'I wrote the merge rules in a JSON gate contract that both the merge checks and CI read, so the same rule applies no matter which model is routed to the job. Verdicts are bound to a head commit, so an older green result cannot be reused after the branch moves.',
    'As of Dec 5, 2026, a pull request may carry at most 4 files. That cap lives in the gate contract, not in a style guide. A test that exercises a live code path counts inside the same cap, so it cannot be bolted on afterwards.',
    'Acceptance tests are written first and must fail on a value comparison before any product code is written. CI, not the author, re-runs the new test at the commit where it first appears. After that commit the test is frozen: CI fails a pull request that edits it later, and the merge check also compares the recorded first-red hash. An import error or a broken environment does not count as a red.',
    'New or changed functions may not score above 6 on a complexity-and-test-coverage measure (CRAP). CI enforces it, and the limit is read from the gate contract.',
    'As of Dec 5, 2026, DreamFlow holds 1,332 merged pull requests, 1,977 commits on main, 418 modules, and 213 tests that exercise live code paths. Those numbers describe a system that has seen a lot of use. They do not, on their own, prove that every change was right.',
    'I run it as a single developer. It is not a hosted service and has not been tried with a team. The checks assume Python projects; porting them to another language has not been done. I do not claim a “faster than by hand” number. A case study on a project DreamFlow was not built for is not ready, and I would rather say so than offer a number I cannot defend.',
  ],
  links: [{ label: 'DreamFlow at DreamStead', href: 'https://dreamstead.ca/' }],
  note: 'DreamFlow is early software, currently at version 0.1.0. Any part of it may still change before a 1.0 release. A walkthrough is available on request. A two-minute demo is planned; the recording is not yet published.',
  figures: DREAMFLOW_FIGURES,
}
