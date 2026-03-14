## Phase 12 Complete: Results View

Implemented a full results experience for generated prompts, including an empty state, dual prompt cards, copy actions, stale-state signaling, and generated-time display. A follow-up revision fixed stale-state baseline handling so newly generated results are fresh and only become stale after subsequent edits.

**Files created/changed:**

- src/components/results/PromptResultCard.tsx
- src/components/results/QuickActions.tsx
- src/components/results/ResultsView.tsx
- src/components/results/index.ts
- src/App.tsx
- src/components/form/PromptForm.tsx

**Functions created/changed:**

- PromptResultCard
- QuickActions
- ResultsView
- PromptForm.onSubmit

**Tests created/changed:**

- No test files added or changed (no dedicated test runner configured in repository)

**Review Status:** APPROVED

**Git Commit Message:**
feat: add results view with copy actions

- add ResultsView with empty and populated prompt states
- add PromptResultCard and QuickActions copy workflows
- show stale badge and generated timestamp after submissions
- fix stale baseline by resetting form to submitted values
