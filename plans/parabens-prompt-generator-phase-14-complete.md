## Phase 14 Complete: Generator Rules Panel

Implemented a new collapsible Generator Rules panel that explains auto-injected constants and output guarantees. The panel is integrated in both desktop and mobile layouts at the required positions and uses existing translated labels in Polish and Portuguese. Production build verification passed.

**Files created/changed:**

- src/components/form/GeneratorRulesPanel.tsx
- src/components/form/index.ts
- src/components/layout/DesktopLayout.tsx
- src/components/layout/MobileLayout.tsx

**Functions created/changed:**

- GeneratorRulesPanel
- DesktopLayout
- MobileLayout

**Tests created/changed:**

- No new test files in this phase
- Verified by successful production build (npm run build)

**Review Status:** APPROVED

**Git Commit Message:**
feat: add generator rules panel

- add collapsible GeneratorRulesPanel with six rule items
- place rules panel in desktop and mobile required locations
- export panel from form barrel and keep build passing
