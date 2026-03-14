# Copilot Instructions

## Project Context

- This repository is a React 19.2 + TypeScript + Vite single-page application.
- Use functional components and hooks only. Do not introduce class components.
- The app is client-rendered. Do not introduce React Server Components, Server Actions, Next.js-specific APIs, or framework-only routing/data APIs unless the stack changes.
- Prefer code that runs cleanly in a Vite browser app with strict TypeScript and standard React DOM rendering.

## Product Architecture

- Treat the product as a three-area UI: form, results, and history.
- Desktop layouts should prioritize form + results with a collapsible history panel.
- Mobile layouts should prioritize sequential tabs or views for form, results, and history.
- The MVP does not depend on a real network API. Prefer local contracts and modules for generator, validation, history, preferences, and clipboard behavior.

## React 19.2 Guidance

- Prefer modern React 19 patterns when they are supported in a client-side Vite application.
- Use `useActionState`, `useOptimistic`, `startTransition`, and `useDeferredValue` when they materially improve UX or state flow.
- Use `useEffectEvent()` to separate non-reactive logic from effects when it reduces dependency noise or unnecessary reconnects.
- Use direct `ref` props in React 19 compatible component APIs instead of introducing `forwardRef` by default.
- Use React 19 context rendering syntax when it improves clarity, but keep patterns consistent within a feature.
- Use Suspense only when the loading model is intentionally designed for it.
- Do not force React 19.2 features into simple components where plain state and props are clearer.

## Do Not Assume Unsupported Features

- Do not generate React Server Components in this repo.
- Do not generate Server Actions or rely on form actions that require a server framework.
- Do not use `cacheSignal` unless the implementation context explicitly supports cached server resources.
- Do not introduce `<Activity>` unless the installed React version and app behavior are verified to support it and the feature genuinely benefits from preserved hidden state.
- Do not assume the React Compiler is enabled. Optimize deliberately rather than relying on compiler-only behavior.

## Component and State Patterns

- Keep components focused and composable. Extract repeated logic into hooks or helper modules when reuse is real.
- Prefer colocated state first. Introduce shared state only when multiple distant consumers need the same source of truth.
- When shared client state is needed, start with React context or a small focused store; do not add a heavy state library without a clear reason.
- Use discriminated unions and explicit interfaces for non-trivial component states.
- Avoid one-letter variable names and vague state names.

## Forms and Validation

- Build forms with accessible labels, descriptions, validation feedback, and keyboard support.
- Use progressive enhancement ideas where useful, but keep implementations compatible with a Vite SPA.
- Keep validation logic explicit and testable. Prefer schema-driven or shared validation helpers when forms become complex.
- Separate input presentation from validation and submission logic when that improves maintainability.

## Performance Guidance

- Prefer fixing rendering and state-flow issues at the source before adding memoization.
- Do not add `useMemo` or `useCallback` by default. Add them only for measured or structurally obvious reasons.
- Use `startTransition` for non-urgent UI updates that would otherwise block typing or interaction.
- Use `useDeferredValue` for expensive derived views such as filtered results or search output.
- Lazy load genuinely heavy UI branches when it reduces initial bundle cost.

## Accessibility and UI Quality

- Use semantic HTML first: `main`, `section`, `nav`, `button`, `label`, `form`, and proper heading structure.
- Ensure every interactive element is keyboard accessible and has an appropriate accessible name.
- Provide clear focus states and avoid relying on color alone to convey status.
- Build responsive layouts intentionally for both desktop and mobile, not as an afterthought.
- Preserve or improve visual quality; avoid generic placeholder UI when implementing product screens.

## TypeScript and Error Handling

- Use strict, explicit TypeScript types for props, return values, and public helpers.
- Prefer narrowing and small helper functions over unsafe assertions.
- Handle loading, empty, success, and error states explicitly in the UI.
- Add error boundaries or resilient fallback UI where a failure would otherwise collapse a major feature area.

## Testing and Verification

- When adding non-trivial logic, include or suggest tests that match the project tooling.
- Prefer React Testing Library style tests for UI behavior over implementation-detail tests.
- Verify lint and build compatibility for meaningful changes when practical.

## Code Generation Style

- Match the existing repository style: TypeScript, functional React, concise components, and minimal abstraction.
- Do not import `React` just for JSX.
- Keep comments sparse and only use them when they explain non-obvious intent.
- Prefer complete, working code over pseudo-code.
- When proposing a new pattern, keep it consistent with the current stack and explain the tradeoff briefly.
