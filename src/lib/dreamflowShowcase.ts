/**
 * Optional drop-in: a PitchShowcase of the live DreamFlow mechanics.
 * Render on the Projects tab under the DreamFlow card
 * (and on a dedicated page if one is added later).
 *
 * Draft only. Do not commit, push, or publish until Luke approves.
 *
 * Badge tone uses the existing 'built' | 'designed' union.
 * "Live" means merged and running, matching conductor/docs/PRODUCT.md.
 */
import type { PitchShowcase } from './pitches'

export const DREAMFLOW_SHOWCASE: PitchShowcase = {
  id: 'dreamflow-mechanics',
  navLabel: 'DreamFlow',
  title: 'How DreamFlow keeps agents honest',
  intro: [
    'A confident report is not evidence. DreamFlow’s answer is a narrower unit of work, and checks written in code rather than in a prompt.',
    'Counts and contract limits below are labeled as of Dec 5, 2026. Only work that is live — merged and running — is described as shipped. The outcome-level story on dreamstead.ca stays above this detail; this section is the same claims, with the mechanics filled in.',
  ],
  items: [
    {
      title: 'A file cap in the gate contract',
      badge: 'Live',
      badgeTone: 'built',
      status:
        'Live. As of Dec 5, 2026, the gate contract sets the cap at 4 files. A pull request that grows past that cap is refused.',
      problem:
        'An agent asked to fix one function will also tidy an import, rewrite a comment, and adjust a neighbouring test. Each edit is defensible; together they produce a change nobody asked for and no reviewer can hold in their head.',
      built: [
        'The cap is not advice. It is a number in the JSON gate contract, and the merge checks read that number.',
        'A build may not touch a path outside the short list of files named in the spec, and the pull request may not grow past the cap.',
        'A test that exercises a live code path counts inside the same 4 files, so that test cannot be bolted on afterwards as an exception.',
      ],
      tech: 'JSON gate contract, merge checks, CI.',
    },
    {
      title: 'Red-first CI',
      badge: 'Live',
      badgeTone: 'built',
      status:
        'Live. Before any product code is written, the acceptance test exists and fails. CI, not the author, re-proves that red at the test-only commit.',
      problem:
        'A test that fails because a module does not exist yet is evidence that the import is missing, not that the behaviour is wrong. A cheap red can be borrowed from a broken environment.',
      built: [
        'The new test is required to fail on an assertion about a value comparison. An import error, a collection failure, or any other exception type is classified as something else and does not count as a red.',
        'CI runs that test at the commit where it first appears, before the product change lands.',
        'A new test file must first appear in a test-only commit, so the red is on record before any product code.',
      ],
      tech: 'CI, acceptance tests, Python.',
    },
    {
      title: 'Frozen tests',
      badge: 'Live',
      badgeTone: 'built',
      status:
        'Live. After the red commit the test is frozen: CI fails a pull request that edits it, and the merge check compares the recorded first-red hash.',
      problem:
        'A model under pressure to make a test pass has a cheap move: change the test. The code looks done, the suite is green, and the evidence that the behaviour works has quietly gone.',
      built: [
        'The test may not change after its red commit, and CI also refuses edits to existing tests. An edit after red is a hard stop rather than a review comment.',
        'The merge check compares a recorded hash of each red test with the current file, so a quiet change shows up even if it slips past review.',
        'The builder is told not to edit the acceptance test. The check does not rely on it having read that instruction.',
      ],
      tech: 'CI, recorded first-red hash, merge checks.',
    },
    {
      title: 'A complexity-and-coverage ceiling',
      badge: 'Live',
      badgeTone: 'built',
      status:
        'Live, enforced in CI. As of Dec 5, 2026, new or changed functions may not score above 6 on the CRAP measure, which weighs a function’s complexity against how well tests cover it.',
      problem:
        'A change that packs too much into one function is hard to review and easy for an agent to grow past what was asked.',
      built: [
        'The same JSON gate contract carries the ceiling of 6. A CI check scores each new or changed function and fails the pull request when one is over.',
        'Older functions that were already over the line are tracked as debt that may only fall, never grow.',
      ],
      tech: 'JSON gate contract, merge checks.',
    },
    {
      title: 'A gate contract, not a prompt',
      badge: 'Live',
      badgeTone: 'built',
      status:
        'Live. The merge policy is a JSON contract that the merge checks and CI both read. A person approves every merge after the required checks pass.',
      problem:
        'A policy that lives only in a prompt is a matter of taste. Two checks can disagree, and there is no file and line to point at.',
      built: [
        'The same contract applies to every model the config routes to. A disagreement between two checks is a bug with a file and a line number.',
        'Each check is a separate component in front of the merge rather than a longer prompt: the file cap, the red-first record, frozen tests, the complexity ceiling, a diff guard, protected paths, import boundaries, and the test suite, which includes tests that exercise live code paths.',
        'A verdict is bound to a head commit, not to a branch name in the abstract. When the branch moves, the old green is stale and the checks run again.',
        'Taste, safety, and the last word stay with a person: every merge is approved by one after the checks are green.',
      ],
      tech: 'JSON contracts, CI, merge checks, Python.',
    },
  ],
  footnote:
    'DreamFlow is early software, currently at version 0.1.0. It runs for a single developer today, has not been tried with a team, and has no hosted service. The checks assume Python projects. A fair “faster than by hand” comparison is not claimed here. A case study on a project DreamFlow was not built for is not ready.',
}
