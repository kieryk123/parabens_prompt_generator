## Phase 3 Complete: Core Domain Logic - Prompt Generator

Implemented the pure deterministic prompt generation engine that converts validated form data into Prompt A and Prompt B with required business rules. Prompt A now consistently injects generator constants and text placement logic, while Prompt B applies deterministic framing and pose variation by change level. The phase is review-approved and passes production build verification.

**Files created/changed:**

- src/lib/generator.ts
- src/lib/index.ts

**Functions created/changed:**

- generatePromptPair
- buildPromptA
- buildPromptB
- buildSubject
- stripEmptyFields
- generateEntryLabel

**Tests created/changed:**

- No automated tests added in this phase (no test runner configured in package.json)
- Verification performed via static review and `npm run build`

**Review Status:** APPROVED

**Git Commit Message:**
feat: add deterministic prompt pair generator

- implement prompt A and prompt B generation rules
- add deterministic framing and pose change mappings
- add field stripping and history label generation utilities
