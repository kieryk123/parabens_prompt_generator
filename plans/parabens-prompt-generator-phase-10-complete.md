## Phase 10 Complete: Form - Subject Sections (Characters 1 & 2)

Implemented the reusable subject form section and integrated it for both characters in the main prompt form. This phase delivers all required subject fields, mobile accordion behavior, and upper-clothing-driven revalidation for text carrier constraints using the shared strict schema. Independent review approved the implementation.

**Files created/changed:**

- src/components/form/SubjectSection.tsx
- src/components/form/PromptForm.tsx
- src/components/form/index.ts

**Functions created/changed:**

- SubjectSection
- PromptForm

**Tests created/changed:**

- No automated tests added in this phase (no test runner script is configured in package.json).
- Validation executed with npm run lint and npm run build.

**Review Status:** APPROVED

**Git Commit Message:**
feat: add reusable subject form sections

- create SubjectSection with all character fields
- render subject_1 and subject_2 in PromptForm
- wire bare-chest change to text carrier revalidation
