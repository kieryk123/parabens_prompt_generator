## Phase 13 Complete: History Panel

Delivered a complete history experience with list, detail, copy, delete, and open-as-base actions across desktop and mobile layouts. The phase also introduced dirty-state protection with confirmation before replacing in-progress form edits, plus reliability fixes for storage failure feedback and result/form synchronization when loading history entries.

**Files created/changed:**

- src/context/HistoryContext.tsx
- src/context/AppStateContext.tsx
- src/context/index.ts
- src/hooks/useFormReadiness.ts
- src/main.tsx
- src/App.tsx
- src/components/form/PromptForm.tsx
- src/components/layout/MobileLayout.tsx
- src/components/history/HistoryEmptyState.tsx
- src/components/history/HistoryListItem.tsx
- src/components/history/HistoryList.tsx
- src/components/history/HistoryDetail.tsx
- src/components/history/UnsavedChangesDialog.tsx
- src/components/history/HistoryPanel.tsx
- src/components/history/index.ts
- src/i18n/locales/pl.ts
- src/i18n/locales/pt.ts

**Functions created/changed:**

- HistoryProvider
- useHistoryContext
- AppStateProvider.requestFormLoad
- AppStateProvider.consumePendingFormData
- PromptForm.onSubmit
- HistoryPanel
- HistoryList
- HistoryListItem
- HistoryDetail
- HistoryEmptyState
- UnsavedChangesDialog
- MobileLayout (reset-to-form tab effect)

**Tests created/changed:**

- No test files added or changed (no dedicated test runner configured in repository)

**Review Status:** APPROVED

**Git Commit Message:**
feat: add history panel and base-load flow

- add history list/detail UI with copy, delete, and open actions
- add dirty-state confirmation before loading history as base
- clear stale results when loading history into the form
- show localized error toasts for history save/delete failures
