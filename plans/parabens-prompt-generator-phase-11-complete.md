## Phase 11 Complete: Form - Text, Change Level and Generation

Implemented the phase 11 form flow by adding dedicated sections for text configuration, change level selection, and submission readiness. The submit pipeline now generates prompt pairs, stores history entries, and scrolls to results, while preserving mobile results switching behavior already handled by layout state.

**Files created/changed:**

- src/components/form/TextSection.tsx
- src/components/form/ChangeLevelSection.tsx
- src/components/form/GenerateSection.tsx
- src/components/form/PromptForm.tsx
- src/components/form/index.ts
- src/components/layout/DesktopLayout.tsx

**Functions created/changed:**

- TextSection
- ChangeLevelSection
- GenerateSection
- PromptForm

**Tests created/changed:**

- No automated tests were added in this phase.

**Review Status:** APPROVED

**Git Commit Message:**
feat: add phase 11 form generation flow

- add text, change level, and generate form sections
- enforce bare-chest text carrier blocking and auto-clear
- wire prompt generation, history save, and results scrolling
