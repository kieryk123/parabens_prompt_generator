## Phase 8 Complete: App Shell & Layout Components

Implemented a responsive application shell with desktop and mobile layouts, including toolbar controls, language switching, local-data notice, and readiness signaling. The phase now provides a working fallback form/results/history flow so readiness and reset behavior are functional even before Phase 9 form integration. Independent review approved the phase after iterative fixes.

**Files created/changed:**

- src/components/layout/AppShell.tsx
- src/components/layout/Toolbar.tsx
- src/components/layout/DesktopLayout.tsx
- src/components/layout/MobileLayout.tsx
- src/components/layout/MobileTabs.tsx
- src/components/layout/LanguageSwitcher.tsx
- src/components/layout/ReadinessIndicator.tsx
- src/components/layout/LocalDataNotice.tsx
- src/components/layout/FallbackFormPlaceholder.tsx
- src/components/layout/index.ts
- src/App.tsx
- src/context/AppStateContext.tsx
- src/hooks/useFormReadiness.ts
- src/hooks/index.ts
- src/i18n/locales/pl.ts
- src/i18n/locales/pt.ts

**Functions created/changed:**

- AppShell
- Toolbar
- DesktopLayout
- MobileLayout
- MobileTabs
- LanguageSwitcher
- ReadinessIndicator
- LocalDataNotice
- FallbackFormPlaceholder
- useFormReadiness
- AppStateProvider (extended with form readiness and reset contract)
- requestFormReset
- setFormReadiness
- resetFormReadiness

**Tests created/changed:**

- No automated tests added in this phase (test script is not configured in the workspace).
- Validation performed with npm run build and npm run lint.

**Review Status:** APPROVED with minor recommendations

**Git Commit Message:**
feat: build responsive app shell layout

- add desktop and mobile layouts with toolbar and history panel
- add language switcher, readiness indicator, and local-data notice
- wire new-set flow to dirty confirmation and reset contract
