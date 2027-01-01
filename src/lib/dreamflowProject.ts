/**
 * Public portfolio DreamFlow project card (marketing-only copy).
 */
import type { PitchFigure, PitchProject } from './pitches'

export const DREAMFLOW_ONE_LINER =
  'DreamStead’s DreamFlow keeps coding agents honest: small, tested changes that match what was meant, with a person keeping the last word.'

/** Short reference for employer pitch letters (marketing-only). */
export const DREAMFLOW_LETTER_REFERENCE = `${DREAMFLOW_ONE_LINER} Learn more at https://dreamstead.ca/.`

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

export const DREAMFLOW_FIGURES: PitchFigure[] = [DREAMFLOW_BANNER_FIGURE, DREAMFLOW_DEMO_FIGURE]

export const DREAMFLOW_PROJECT: PitchProject = {
  title: 'DreamStead’s DreamFlow',
  meta: 'Nov 2026 – present · Independent (solo)',
  summary:
    'DreamStead’s DreamFlow keeps coding agents honest. I’m building it so an idea becomes small, tested changes that match what was meant, while taste, safety, and the last word stay with a person. DreamFlow is early software, and early access is planned as a free local kit.',
  sections: [
    {
      heading: 'DreamStead’s DreamFlow: public preview',
      body:
        'I built DreamFlow’s public preview to share with the developer community and show how I approach AI-assisted development. AI coding agents can make a test pass by changing the test, and the preview catches that with three checks you run on your own machine. The first confirms a new test failed before the fix and wasn’t edited afterward. The second keeps existing tests and protected files from being changed. The third limits how many files one change can touch. In the short demo, a test edited to cheat is refused and an honest fix is accepted. It’s free, MIT-licensed, and needs no model key. The full DreamFlow system is still being built.',
      links: [
        { label: 'DreamStead', href: 'https://dreamstead.ca' },
        { label: 'DreamFlow preview on GitHub', href: 'https://github.com/DreamStead/dreamflow-beta' },
      ],
    },
    {
      heading: 'What DreamFlow delivers',
      bullets: [
        '**Small, tested changes:** bring an idea and get back small, tested changes that match what was asked for.',
        '**Checks that back up the result:** every change comes with tests, and nothing lands until the automatic checks pass.',
        '**A clear, checked result you can trust:** you see what changed and whether it passed, so you don’t have to take a model’s word for it.',
        '**You stay in control:** taste, safety, and the last word stay with a person.',
      ],
    },
    {
      heading: 'Development waves',
      bullets: [
        '**Wave 0 · Current: Foundation and reliability.** A clean, repeatable local workflow, so every change runs predictably and checks stay fast. In progress.',
        '**Wave 1 · Next: Real-world proof runs.** Running the full workflow end to end on real DreamStead work, including an external project, once Wave 0 wraps up. Planned.',
        '**Wave 2 · Upcoming: Broader automation and polish.** Stronger automatic quality checks, broader repeatable automation, clearer visibility into every change, and a more polished everyday experience once real-world proof confirms reliability, preparing for the free local early-access kit. Planned.',
      ],
    },
  ],
  links: [
    { label: 'DreamStead', href: 'https://dreamstead.ca' },
    { label: 'DreamFlow preview on GitHub', href: 'https://github.com/DreamStead/dreamflow-beta' },
  ],
  note: 'DreamFlow is early software. There is no launch date.',
  figures: DREAMFLOW_FIGURES,
}