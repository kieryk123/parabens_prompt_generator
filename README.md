# Parabens Prompt Generator

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)

## Project Description

Parabens Prompt Generator is a responsive, local-first web application for generating two related JSON prompts, Prompt A and Prompt B, for the Nano Banana format. It is designed to reduce the time needed to prepare consistent two-shot scene prompts for AI image generation and downstream image-to-video workflows.

The product focuses on a fast form-based workflow instead of manual JSON editing. Users configure exactly two subjects, define the scene, add optional personalized text, and generate a deterministic pair of English-language JSON prompts with one action. The interface is available in Polish and Portuguese, while the output JSON remains in English.

Key capabilities in the current MVP:

- Configure exactly two subjects with consistent appearance, clothing, and pose data.
- Generate two linked prompts where Prompt B preserves the base scene while applying a controlled change level.
- Add a shared personalized text and choose a text carrier such as clothing, wall, balloons, decoration, or cake.
- Copy Prompt A and Prompt B with one click.
- Store up to 50 prompt sets locally in browser history.
- Re-open history entries for further editing without any backend or account system.

Additional project documentation:

- Product requirements: [.ai/prd.md](.ai/prd.md)
- Technical stack notes: [.ai/tech-stack.md](.ai/tech-stack.md)
- Implementation plan: [plans/parabens-prompt-generator-plan.md](plans/parabens-prompt-generator-plan.md)
- Latest completion note: [plans/parabens-prompt-generator-phase-15-complete.md](plans/parabens-prompt-generator-phase-15-complete.md)

## Table of Contents

- [Project Description](#project-description)
- [Tech Stack](#tech-stack)
- [Getting Started Locally](#getting-started-locally)
- [Available Scripts](#available-scripts)
- [Project Scope](#project-scope)
- [Project Status](#project-status)
- [License](#license)

## Tech Stack

### Frontend and Build

- React 19.2 for the client-side UI.
- TypeScript 5.9 for strict typing.
- Vite 7 for local development and production builds.
- Tailwind CSS 4 for styling.

### Forms, Validation, and Internationalization

- React Hook Form for form state management.
- Zod for validation and data contracts.
- i18next and react-i18next for Polish and Portuguese interface translations.

### Application Architecture

- Local component and context-driven state management.
- A dedicated domain module for deterministic Prompt A and Prompt B generation.
- localStorage-based persistence for history and browser-only data.
- navigator.clipboard integration for one-click prompt copying.

### Quality Tooling

- ESLint 9 for linting.
- Vitest for tests.
- Testing Library and jsdom for UI and interaction testing.

### Hosting Model

- Static deployment with no backend requirement.
- Suitable for platforms such as Vercel, Netlify, or other static hosting environments.

## Getting Started Locally

### Prerequisites

- Node.js
- npm

The repository does not currently include a `.nvmrc` file, so the Node.js version is not pinned in source control.

### Installation

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

By default, Vite will start a local development server and print the local URL in the terminal.

### Create a Production Build

```bash
npm run build
```

### Preview the Production Build Locally

```bash
npm run preview
```

### Run Linting and Tests

```bash
npm run lint
npm run test
```

## Available Scripts

| Script            | Description                                                               |
| ----------------- | ------------------------------------------------------------------------- |
| `npm run dev`     | Starts the Vite development server.                                       |
| `npm run build`   | Runs TypeScript project builds and creates a production bundle with Vite. |
| `npm run lint`    | Runs ESLint across the project.                                           |
| `npm run preview` | Serves the production build locally for verification.                     |
| `npm run test`    | Runs the Vitest test suite once.                                          |

## Project Scope

### Included in the MVP

- A responsive SPA for desktop and mobile use.
- A form-based workflow for configuring exactly two subjects.
- Generation of two related JSON outputs, Prompt A and Prompt B, in English.
- Deterministic change levels between prompts: low, medium, and high.
- Support for scene configuration, clothing, props, lighting, framing, aspect ratio, and custom instructions.
- Support for a shared personalized text and configurable text carrier.
- One-click copy actions for both prompts.
- Local browser history with a maximum of 50 prompt sets.
- Polish and Portuguese interface support.

### Explicitly Out of Scope

- Image generation inside the application.
- Video generation inside the application.
- Integrations with external AI image or video services.
- Authentication, user accounts, and cloud sync.
- JSON editing interfaces.
- Prompt export to files.
- Prompt sharing, favorites, analytics, admin panels, and native mobile apps.

### Product and Technical Constraints

- The MVP supports only one output format: Nano Banana.
- All data is stored locally in the browser.
- Optional fields are omitted from JSON instead of being saved as `null`.
- Prompt differences are rule-based and deterministic rather than AI-generated.
- The app assumes one and only one selfie holder across the two subjects.
- History can be lost if browser storage is cleared.

## Project Status

The project is in active development, with the latest documented implementation milestone marked as complete in [plans/parabens-prompt-generator-phase-15-complete.md](plans/parabens-prompt-generator-phase-15-complete.md). According to that project note, the integration layer, responsive layouts, accessibility and i18n polish, error feedback paths, and automated UI and generator test coverage were finalized and approved.

At a high level, the repository currently represents a fully client-side MVP focused on local prompt generation, local history management, and bilingual UI support. Ongoing work should be expected around refinement, maintenance, and any future scope beyond the documented MVP.

## License

No license has been specified in this repository yet. There is currently no `LICENSE` file and no `license` field in `package.json`.

Until an explicit license is added, the code should be treated as not licensed for public reuse or redistribution.
