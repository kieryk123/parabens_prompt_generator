# Plan: Parabens Prompt Generator — Full MVP Implementation

**Created:** 2026-03-13
**Status:** Ready for Atlas Execution

## Summary

Build a complete React 19 + TypeScript + Vite SPA that lets two users configure scene parameters for exactly two characters, generate two related JSON prompts (Prompt A and Prompt B) for the Nano Banana format, copy them to clipboard, and manage a local history of up to 50 prompt sets. The UI supports Polish and Portuguese with output always in English. The app is fully client-side with localStorage persistence, uses Tailwind CSS for styling, React Hook Form + Zod for form handling, and react-i18next for i18n.

## Context & Analysis

**Current State:**
The project is a fresh Vite + React 19.2 + TypeScript scaffold with only a placeholder `App.tsx`. No application code, no dependencies beyond React and dev tools. Tailwind CSS, React Hook Form, Zod, and react-i18next are not yet installed.

**Relevant Files (existing):**

- `src/App.tsx`: Placeholder component — will be completely replaced
- `src/main.tsx`: React root — will be updated to add providers
- `src/index.css`: Global styles — will be replaced with Tailwind directives
- `src/App.css`: Component styles — will be removed (Tailwind replaces it)
- `index.html`: HTML shell — minor updates (lang, title)
- `vite.config.ts`: Vite config — add Tailwind plugin
- `package.json`: Dependencies — add required packages
- `tsconfig.app.json`: TypeScript config — add path aliases

**Key Architecture Decisions:**

- No router (SPA with single workspace view, mobile tabs via state)
- React Context for language and app-level state
- React Hook Form for the entire form with Zod resolver
- Domain logic in pure TypeScript modules (no React dependency)
- localStorage adapter behind an interface for testability
- All dictionary options stored as typed constants with English values + i18n label keys
- Prompt generation is synchronous, deterministic, pure function

**Dependencies to Install:**

- `tailwindcss`, `@tailwindcss/vite` — styling
- `react-hook-form`, `@hookform/resolvers` — form management
- `zod` — validation schemas
- `react-i18next`, `i18next` — internationalization
- `uuid` (or `crypto.randomUUID()`) — history entry IDs

## Implementation Phases

---

### Phase 1: Project Foundation — Tooling, Dependencies & Configuration

**Objective:** Set up Tailwind CSS, React Hook Form, Zod, i18next, path aliases, and project folder structure so all subsequent phases have a working infrastructure.

**Files to Create/Modify:**

- `package.json`: Add dependencies
- `vite.config.ts`: Add Tailwind plugin and path alias
- `tsconfig.app.json`: Add `paths` for `@/` alias
- `index.html`: Update `lang` attribute and `<title>`
- `src/index.css`: Replace with Tailwind directives
- Delete `src/App.css`
- `src/i18n/index.ts`: i18next configuration
- `src/i18n/locales/pl.ts`: Polish translations dictionary
- `src/i18n/locales/pt.ts`: Portuguese translations dictionary
- `src/main.tsx`: Wrap app with i18next provider

**Folder Structure to Create:**

```
src/
  components/
    ui/            — shared low-level UI components
    form/          — form section components
    results/       — prompt result display components
    history/       — history panel components
    layout/        — app shell, toolbar, mobile tabs
  hooks/           — custom hooks
  lib/             — pure domain logic (generator, storage, clipboard)
  types/           — shared TypeScript types and interfaces
  data/            — dictionaries and constants
  i18n/            — i18next config and locale files
    locales/
  context/         — React context providers
```

**Steps:**

1. Install dependencies: `npm install tailwindcss @tailwindcss/vite react-hook-form @hookform/resolvers zod react-i18next i18next`
2. Configure Tailwind in `vite.config.ts` (add `tailwindcss()` plugin)
3. Replace `src/index.css` with `@import "tailwindcss";`
4. Delete `src/App.css`
5. Add `@/` path alias in `tsconfig.app.json` (`"paths": {"@/*": ["./src/*"]}`) and `vite.config.ts` (`resolve.alias`)
6. Update `index.html`: set `lang="pl"` and `<title>Parabens Prompt Generator</title>`
7. Create folder structure (empty `index.ts` barrel files where needed)
8. Create `src/i18n/index.ts` with i18next init (default `pl`, fallback `pl`, resources from locale files)
9. Create `src/i18n/locales/pl.ts` and `src/i18n/locales/pt.ts` with initial empty translation objects scaffolded with all section keys
10. Update `src/main.tsx` to import `./i18n` before rendering
11. Verify `npm run build` passes with no errors

**Acceptance Criteria:**

- [ ] `npm run build` succeeds
- [ ] `npm run dev` serves a blank Tailwind-styled page
- [ ] Path alias `@/` resolves correctly
- [ ] i18next initializes without errors
- [ ] Folder structure is in place

---

### Phase 2: Domain Types & Data Dictionaries

**Objective:** Define all TypeScript types, Zod schemas, and dictionary constants that the entire application depends on. This is the single source of truth for data shape.

**Files to Create:**

- `src/types/form.ts` — Form data types and Zod schema
- `src/types/prompt.ts` — Output prompt JSON types
- `src/types/history.ts` — History entry types
- `src/types/index.ts` — Barrel export
- `src/data/dictionaries.ts` — All predefined option lists
- `src/data/constants.ts` — Generator constants (negative_prompt, defaults, change levels)
- `src/data/index.ts` — Barrel export

**Type Definitions:**

```typescript
// === Form Types ===

type Gender = "female" | "male";
type ChangeLevel = "low" | "medium" | "high";
type SelfieHolder = "subject_1" | "subject_2";

interface SubjectFormData {
  gender: Gender;
  age: string; // free text, no min/max
  ethnicity: string; // hybrid: list + custom
  skin_tone: string; // hybrid
  height: string; // hybrid
  build: string; // hybrid
  pose: string; // hybrid (includes emotion)
  hair_color: string; // hybrid
  hair_length: string; // hybrid
  hair_type_or_style: string; // hybrid
  eyes: string; // hybrid (eye color)
  upper_clothing: string; // hybrid, supports "bare chest"/"no upper clothing"
  lower_clothing: string; // hybrid
  prop?: string; // optional, hybrid
}

interface SceneFormData {
  location: string; // hybrid
  framing: string; // hybrid
  lighting: string; // hybrid
  aspect_ratio: "9:16" | "16:9";
  custom_instructions?: string; // free text
}

interface TextFormData {
  personalized_text?: string; // free text
  text_carrier?: string; // hybrid
}

interface PromptSetFormData {
  scene: SceneFormData;
  selfie_holder: SelfieHolder;
  subject_1: SubjectFormData;
  subject_2: SubjectFormData;
  text: TextFormData;
  change_level: ChangeLevel;
}

// === Output Prompt JSON Types ===

interface PromptSubject {
  gender: string;
  age: string;
  ethnicity: string;
  skin_tone: string;
  height: string;
  build: string;
  pose: string;
  hair_color: string;
  hair_length: string;
  hair_type_or_style: string;
  eyes: string;
  upper_clothing: string;
  lower_clothing: string;
  is_selfie_holder: boolean;
  prop?: string;
  text_on_clothing?: string;
}

interface PromptJSON {
  style: "photorealistic";
  scene_type: "selfie";
  camera_visible: false;
  location: string;
  framing: string;
  lighting: string;
  aspect_ratio: string;
  subject_1: PromptSubject;
  subject_2: PromptSubject;
  personalized_text?: string;
  text_carrier?: string;
  custom_instructions?: string;
  negative_prompt: string;
}

interface PromptPair {
  promptA: PromptJSON;
  promptB: PromptJSON;
}

// === History Types ===

interface HistoryEntry {
  id: string;
  createdAt: string; // ISO 8601
  formData: PromptSetFormData;
  promptA: PromptJSON;
  promptB: PromptJSON;
  label: string; // auto-generated short description
}
```

**Dictionary Structure:**
Each dictionary is an array of `{ value: string; labelKey: string }` where `value` is the English string used in JSON output and `labelKey` is the i18n key for UI display.

**Dictionaries to define:**

- Ethnicity options (e.g., "Caucasian", "Latin American", "East Asian", "South Asian", "Black/African", "Middle Eastern", "Southeast Asian", "Mixed")
- Skin tone options (e.g., "very fair", "fair", "light", "medium", "olive", "tan", "brown", "dark brown", "deep dark")
- Hair color options (e.g., "black", "dark brown", "brown", "light brown", "auburn", "red", "strawberry blonde", "blonde", "platinum blonde", "gray", "white")
- Hair length options (e.g., "bald", "buzz cut", "very short", "short", "medium", "shoulder length", "long", "very long")
- Hair style options (e.g., "straight", "wavy", "curly", "coily", "braided", "ponytail", "bun", "afro", "dreadlocks", "pixie cut", "bob")
- Eye color options (e.g., "brown", "dark brown", "hazel", "green", "blue", "gray", "amber", "black")
- Build options (e.g., "slim", "lean", "average", "athletic", "muscular", "curvy", "heavyset", "petite")
- Height options (e.g., "very short", "short", "average height", "tall", "very tall")
- Pose options (e.g., "smiling warmly", "laughing", "looking at camera", "leaning on each other", "arms around shoulders", "peace sign", "waving", "thumbs up", "hugging", "cheek to cheek", "serious expression", "playful expression")
- Location options (e.g., "beach", "park", "city street", "rooftop", "living room", "restaurant", "studio background", "garden", "mountain trail", "cafe")
- Framing options (e.g., "close-up selfie", "medium shot selfie", "wide selfie", "upper body selfie", "full body selfie")
- Lighting options (e.g., "natural daylight", "golden hour", "soft studio lighting", "dramatic side lighting", "neon lights", "overcast", "indoor warm lighting", "backlit")
- Upper clothing options (e.g., "t-shirt", "polo shirt", "dress shirt", "hoodie", "sweater", "tank top", "blouse", "jacket", "suit jacket", "crop top", "bare chest", "no upper clothing")
- Lower clothing options (e.g., "jeans", "shorts", "trousers", "skirt", "dress pants", "sweatpants", "mini skirt", "maxi skirt", "leggings")
- Text carrier options (e.g., "upper clothing", "wall in background", "balloons", "decoration", "cake")
- Prop options (e.g., "sunglasses", "hat", "phone", "drink", "flowers", "flag", "umbrella", "guitar", "camera", "book")

**Constants:**

- `NEGATIVE_PROMPT`: "cartoon, anime, illustration, painting, drawing, sketch, 3D render, CGI, doll, mannequin, deformed, distorted, disfigured, poorly drawn, bad anatomy, wrong anatomy, extra limb, missing limb, floating limbs, mutated hands, extra fingers, missing fingers, blurry, watermark, text overlay, logo, low quality, low resolution"
- `DEFAULT_STYLE`: "photorealistic"
- `DEFAULT_SCENE_TYPE`: "selfie"
- `DEFAULT_CAMERA_VISIBLE`: false
- `MAX_HISTORY_ENTRIES`: 50
- `BARE_CHEST_VALUES`: ["bare chest", "no upper clothing"]

**Zod Schema:**
Create a comprehensive Zod schema for `PromptSetFormData` with:

- Required string fields with `z.string().min(1)` for mandatory fields
- Optional fields with `z.string().optional()`
- Custom refinement for the text_carrier + bare chest rule (FR-026)
- `selfie_holder` as `z.enum(['subject_1', 'subject_2'])`
- `change_level` as `z.enum(['low', 'medium', 'high'])`
- `aspect_ratio` as `z.enum(['9:16', '16:9'])`

**Steps:**

1. Create `src/types/form.ts` with all form data interfaces and the Zod schema
2. Create `src/types/prompt.ts` with output JSON interfaces
3. Create `src/types/history.ts` with history entry interface
4. Create `src/types/index.ts` barrel
5. Create `src/data/dictionaries.ts` with all predefined option arrays
6. Create `src/data/constants.ts` with generator constants
7. Create `src/data/index.ts` barrel
8. Verify `npm run build` passes with all types resolving

**Acceptance Criteria:**

- [ ] All TypeScript interfaces compile without errors
- [ ] Zod schema validates a complete valid form submission
- [ ] Zod schema rejects invalid data (missing required fields)
- [ ] Zod schema enforces text_carrier + bare chest cross-field rule
- [ ] Dictionaries cover all categories listed in PRD FR-012
- [ ] Constants include all required generator defaults (FR-035)
- [ ] `npm run build` passes

---

### Phase 3: Core Domain Logic — Prompt Generator

**Objective:** Implement the pure, deterministic prompt generation engine that transforms form data into Prompt A and Prompt B JSON, applying all business rules from the PRD.

**Files to Create:**

- `src/lib/generator.ts` — Main generator function
- `src/lib/generator.test.ts` — Unit tests (if test runner is set up; otherwise skip tests file and test manually)

**Generator Logic:**

The `generatePromptPair(formData: PromptSetFormData): PromptPair` function:

1. **Build base Prompt A:**
   - Map `scene` fields to top-level JSON keys
   - Inject constants: `style: "photorealistic"`, `scene_type: "selfie"`, `camera_visible: false`
   - Build `subject_1` and `subject_2` objects from form data
   - Set `is_selfie_holder: true` on the designated subject, `false` on the other
   - Handle text_carrier logic:
     - If `text_carrier === "upper clothing"`: add `text_on_clothing` field to BOTH subjects' `upper_clothing` description
     - Otherwise: add `personalized_text` and `text_carrier` at scene level
   - Add `negative_prompt` constant
   - Strip all undefined/empty optional fields (no `null` values — FR-037, FR-038)

2. **Build Prompt B from Prompt A (deep clone + modifications):**
   - Subjects: identical appearance, clothing, and text position (FR-030)
   - Apply deterministic changes based on `change_level`:

   **Change Level Matrix:**
   | Field | Low | Medium | High |
   |-----------------|----------------------------------------|----------------------------------------------|---------------------------------------------------|
   | `framing` | Keep same | Shift one step (e.g., close-up → medium) | Shift two steps or different angle |
   | `pose` (subject positions) | Very slight adjustment ("slightly turned") | Moderate change ("shifted position, different arm placement") | Significant repositioning ("switched sides, different body angle") |
   | `custom_instructions` for B | Append: "very subtle variation in body position" | Append: "moderate variation in poses and framing" | Append: "noticeable variation in composition and body positioning" |

   The changes are deterministic: for the same framing value with the same change_level, always produce the same Prompt B framing. Use a predefined mapping object:

   ```typescript
   const FRAMING_SHIFTS: Record<ChangeLevel, Record<string, string>> = { ... }
   ```

   For poses, append positional modifiers to Prompt B subjects:
   - Low: append ", with a very slight natural shift in posture"
   - Medium: append ", with a moderate natural shift in posture and arm position"
   - High: append ", with a noticeably different body angle and arm position"

3. **Utility: `stripEmptyFields(obj)`** — Recursively remove keys with empty string, null, or undefined values from the output JSON.

4. **Utility: `generateEntryLabel(formData)`** — Create a short human-readable label for history entries. Format: `"{location} • {personalized_text_preview} • {change_level}"` truncated to ~60 chars.

**Steps:**

1. Create `src/lib/generator.ts` with `generatePromptPair` function
2. Implement `buildPromptA` internal helper
3. Implement `buildPromptB` internal helper with change level matrix
4. Implement `stripEmptyFields` utility
5. Implement `generateEntryLabel` utility
6. Export all public functions
7. Manually verify with sample data that output is deterministic and correct
8. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] `generatePromptPair` returns valid `PromptPair` for complete form data
- [ ] Prompt A directly reflects form data with injected constants
- [ ] Prompt B preserves identical subjects (appearance, clothing, text position)
- [ ] Prompt B varies framing/pose based on change_level
- [ ] Same input + same change_level = identical output (deterministic — FR-033)
- [ ] Empty optional fields are omitted, no `null` values (FR-037, FR-038)
- [ ] When text_carrier is "upper clothing", text appears on both subjects' clothing descriptions
- [ ] When either subject has "bare chest"/"no upper clothing" and text_carrier is "upper clothing", throw validation error
- [ ] `negative_prompt` is always injected (FR-035)
- [ ] All output is in English (FR-036)
- [ ] `npm run build` passes

---

### Phase 4: Storage Adapter & Clipboard Utility

**Objective:** Create the localStorage adapter for history persistence and the clipboard utility. Both are isolated from UI.

**Files to Create:**

- `src/lib/storage.ts` — localStorage adapter with error handling
- `src/lib/clipboard.ts` — Clipboard utility with error handling

**Storage Adapter:**

```typescript
interface StorageAdapter {
  getHistory(): HistoryEntry[];
  addEntry(entry: HistoryEntry): { success: boolean; error?: string };
  deleteEntry(id: string): { success: boolean; error?: string };
  getEntry(id: string): HistoryEntry | null;
  getLanguagePreference(): "pl" | "pt";
  setLanguagePreference(lang: "pl" | "pt"): void;
}
```

Implementation details:

- Storage key: `"parabens_history"` for history, `"parabens_lang"` for language
- `addEntry` inserts at the beginning (newest first), enforces MAX_HISTORY_ENTRIES (50) by trimming oldest
- All reads/writes wrapped in try-catch for `QuotaExceededError` and general `DOMException`
- On read failure: return empty array / default 'pl'
- On write failure: return `{ success: false, error: "..." }` — UI can display message

**Clipboard Utility:**

```typescript
async function copyToClipboard(
  json: PromptJSON,
): Promise<{ success: boolean; error?: string }> {
  const text = JSON.stringify(json, null, 2);
  try {
    await navigator.clipboard.writeText(text);
    return { success: true };
  } catch {
    return { success: false, error: "clipboard_not_available" };
  }
}
```

**Steps:**

1. Create `src/lib/storage.ts` with full `StorageAdapter` implementation
2. Create `src/lib/clipboard.ts` with `copyToClipboard` function
3. Create `src/lib/index.ts` barrel
4. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] `getHistory()` returns parsed array from localStorage or empty array on error
- [ ] `addEntry()` prepends entry and removes oldest beyond 50
- [ ] `deleteEntry()` removes correct entry
- [ ] Storage failures return structured error objects, never throw
- [ ] `copyToClipboard()` uses `navigator.clipboard.writeText`
- [ ] Clipboard failures return structured error, never throw
- [ ] Language preference persists across page reloads
- [ ] `npm run build` passes

---

### Phase 5: i18n Translations — Full Polish and Portuguese Dictionaries

**Objective:** Populate complete translation dictionaries for all UI text in Polish and Portuguese.

**Files to Modify:**

- `src/i18n/locales/pl.ts` — Complete Polish translations
- `src/i18n/locales/pt.ts` — Complete Portuguese translations

**Translation Structure:**

```typescript
{
  common: {
    generate: "Generuj" / "Gerar",
    copy: "Kopiuj" / "Copiar",
    cancel: "Anuluj" / "Cancelar",
    confirm: "Potwierdź" / "Confirmar",
    delete: "Usuń" / "Excluir",
    close: "Zamknij" / "Fechar",
    newSet: "Nowy zestaw" / "Novo conjunto",
    history: "Historia" / "Histórico",
    results: "Wyniki" / "Resultados",
    form: "Formularz" / "Formulário",
    copySuccess: "Skopiowano do schowka" / "Copiado para a área de transferência",
    copyError: "Nie udało się skopiować" / "Falha ao copiar",
    storageError: "Nie udało się zapisać w historii" / "Falha ao salvar no histórico",
    localDataNotice: "Dane przechowywane lokalnie..." / "Dados armazenados localmente...",
  },
  scene: {
    title: "Ustawienia sceny" / "Configurações da cena",
    location: "Lokacja" / "Localização",
    framing: "Kadr" / "Enquadramento",
    lighting: "Oświetlenie" / "Iluminação",
    aspectRatio: "Proporcje" / "Proporção",
    customInstructions: "Dodatkowe instrukcje" / "Instruções adicionais",
    // ... placeholder text for all fields
  },
  subject: {
    title: "Postać {{number}}" / "Personagem {{number}}",
    gender: "Płeć" / "Gênero",
    female: "Kobieta" / "Mulher",
    male: "Mężczyzna" / "Homem",
    age: "Wiek" / "Idade",
    ethnicity: "Etniczność" / "Etnia",
    skinTone: "Kolor skóry" / "Tom de pele",
    height: "Wzrost" / "Altura",
    build: "Sylwetka" / "Corpo",
    pose: "Poza i emocja" / "Pose e emoção",
    hairColor: "Kolor włosów" / "Cor do cabelo",
    hairLength: "Długość włosów" / "Comprimento do cabelo",
    hairStyle: "Styl włosów" / "Estilo do cabelo",
    eyes: "Kolor oczu" / "Cor dos olhos",
    upperClothing: "Góra stroju" / "Roupa superior",
    lowerClothing: "Dół stroju" / "Roupa inferior",
    prop: "Rekwizyt (opcjonalnie)" / "Acessório (opcional)",
    selfieHolder: "Osoba trzymająca kadr" / "Pessoa segurando a câmera",
    customValue: "Wpisz własną wartość..." / "Digite um valor personalizado...",
  },
  text: {
    title: "Napis personalizowany" / "Texto personalizado",
    personalizedText: "Tekst napisu" / "Texto da inscrição",
    textCarrier: "Nośnik napisu" / "Suporte do texto",
    textCarrierWarning: "Nie można użyć ubrania..." / "Não é possível usar roupa...",
  },
  changeLevel: {
    title: "Poziom zmiany A/B" / "Nível de alteração A/B",
    low: "Niski" / "Baixo",
    medium: "Średni" / "Médio",
    high: "Wysoki" / "Alto",
    lowDescription: "Minimalna zmiana kadru..." / "Mudança mínima...",
    mediumDescription: "Umiarkowana zmiana..." / "Mudança moderada...",
    highDescription: "Wyraźna zmiana..." / "Mudança significativa...",
  },
  results: {
    title: "Wyniki generowania" / "Resultados da geração",
    promptA: "Prompt A" / "Prompt A",
    promptB: "Prompt B" / "Prompt B",
    copyA: "Kopiuj Prompt A" / "Copiar Prompt A",
    copyB: "Kopiuj Prompt B" / "Copiar Prompt B",
    stale: "Wyniki nieaktualne" / "Resultados desatualizados",
    emptyState: "Wypełnij formularz..." / "Preencha o formulário...",
    generatedAt: "Wygenerowano: {{time}}" / "Gerado em: {{time}}",
  },
  history: {
    title: "Historia lokalna" / "Histórico local",
    emptyState: "Brak wpisów..." / "Nenhuma entrada...",
    openAsEdit: "Otwórz jako bazę" / "Usar como base",
    deleteEntry: "Usuń wpis" / "Excluir entrada",
    confirmDelete: "Czy na pewno chcesz usunąć?" / "Tem certeza que deseja excluir?",
    detail: "Szczegóły wpisu" / "Detalhes da entrada",
  },
  unsavedChanges: {
    title: "Niezapisane zmiany" / "Alterações não salvas",
    message: "Masz niezapisane zmiany..." / "Você tem alterações não salvas...",
    discard: "Odrzuć zmiany" / "Descartar alterações",
    goBack: "Wróć do formularza" / "Voltar ao formulário",
  },
  generatorRules: {
    title: "Stałe zasady generatora" / "Regras fixas do gerador",
    photorealism: "Styl: fotorealistyczny" / "Estilo: fotorrealista",
    selfieMode: "Tryb: selfie" / "Modo: selfie",
    invisibleCamera: "Kamera: niewidoczna" / "Câmera: invisível",
    negativePrompt: "Negatywne instrukcje..." / "Instruções negativas...",
    emptyFieldsOmitted: "Puste pola pomijane" / "Campos vazios omitidos",
    outputLanguage: "Język wyjściowy: angielski" / "Idioma de saída: inglês",
  },
  // Dictionary option labels...
  dictionaries: {
    // All dictionary values get labelKeys here
    // e.g., ethnicity_caucasian: "Kaukaska" / "Caucasiana"
    // ... full set per dictionary category
  },
  validation: {
    required: "Pole wymagane" / "Campo obrigatório",
    textCarrierBlocked: "Nie można użyć ubrania..." / "Não é possível usar roupa...",
    notReady: "Uzupełnij wymagane pola" / "Preencha os campos obrigatórios",
  }
}
```

**Steps:**

1. Define full translation structure type in `src/i18n/types.ts`
2. Populate `src/i18n/locales/pl.ts` with complete Polish translations
3. Populate `src/i18n/locales/pt.ts` with complete Portuguese translations
4. Ensure all dictionary option labels have translations in both languages
5. Verify i18next loads and switches languages correctly

**Acceptance Criteria:**

- [ ] Both translation files have identical key structure
- [ ] All UI strings from all components are covered
- [ ] Dictionary option labels are translated in both languages
- [ ] Language switching works at runtime
- [ ] `npm run build` passes

---

### Phase 6: Shared UI Components

**Objective:** Build the reusable, accessible low-level UI components that form sections and other views will compose.

**Files to Create:**

- `src/components/ui/HybridSelect.tsx` — Select with custom value input (combobox pattern)
- `src/components/ui/FormField.tsx` — Label + input + error wrapper
- `src/components/ui/Button.tsx` — Styled button with variants
- `src/components/ui/Badge.tsx` — Status badge (stale indicator)
- `src/components/ui/Toast.tsx` — Toast notification system
- `src/components/ui/Modal.tsx` — Accessible modal dialog
- `src/components/ui/Disclosure.tsx` — Collapsible panel (accordion)
- `src/components/ui/JsonBlock.tsx` — Formatted JSON display with horizontal scroll
- `src/components/ui/RadioGroup.tsx` — Radio button group for gender, change level, etc.
- `src/components/ui/TextArea.tsx` — Textarea for custom instructions / personalized text
- `src/components/ui/index.ts` — Barrel export

**HybridSelect Component (Critical):**
This is the most important shared component. It must:

- Accept an array of options `{ value: string; labelKey: string }` + allow `customValue`
- Show a dropdown/listbox of predefined options
- Include "custom value" option that reveals a text input
- Integrate with React Hook Form via `Controller`
- Support accessible labeling, keyboard navigation
- Display validation errors inline
- Render all option labels through i18n `t()` function

**Modal Component:**

- Focus trap on open
- Return focus to trigger element on close
- `Escape` key closes
- Backdrop click closes (optional)
- Accessible: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`

**Toast Component:**

- Lightweight notification system using React context
- `useToast()` hook returns `{ showToast(message, type) }`
- Auto-dismiss after 3 seconds
- Types: success, error, info
- Positioned fixed bottom-right (desktop) / bottom-center (mobile)

**Steps:**

1. Create `Button` component with primary/secondary/ghost variants
2. Create `FormField` wrapper with label, description, and error message slots
3. Create `HybridSelect` with dropdown + custom input mode, RHF integration
4. Create `RadioGroup` with RHF integration
5. Create `TextArea` with RHF integration
6. Create `Badge` component for stale indicator
7. Create `Modal` component with focus trap and accessibility
8. Create `Disclosure` component (details/summary pattern)
9. Create `JsonBlock` component with syntax highlighting and horizontal scroll
10. Create `Toast` context provider and `useToast` hook
11. Create barrel export
12. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] `HybridSelect` switches between list selection and custom input
- [ ] All form components integrate with React Hook Form `Controller`
- [ ] Modal traps focus and returns it on close
- [ ] Toast system shows and auto-dismisses messages
- [ ] All interactive elements are keyboard accessible
- [ ] All components have proper `aria-*` attributes
- [ ] Components use Tailwind utility classes exclusively
- [ ] `npm run build` passes

---

### Phase 7: App Context & State Management

**Objective:** Create the React context providers that manage app-level state: language preference, form dirty state, generation results, and toast notifications.

**Files to Create:**

- `src/context/LanguageContext.tsx` — Language switcher context
- `src/context/AppStateContext.tsx` — Generation results, staleness, dirty state
- `src/context/ToastContext.tsx` — Toast notification state
- `src/context/index.ts` — Barrel export
- `src/hooks/useLanguage.ts` — Hook for language switching
- `src/hooks/useDirtyState.ts` — Hook for tracking form dirty state
- `src/hooks/useGenerationResults.ts` — Hook for managing Prompt A/B results + staleness
- `src/hooks/useHistory.ts` — Hook for history CRUD operations
- `src/hooks/useClipboard.ts` — Hook wrapping clipboard utility with toast
- `src/hooks/index.ts` — Barrel export

**LanguageContext:**

- Stores `language: 'pl' | 'pt'`
- On mount, reads from `StorageAdapter.getLanguagePreference()`
- On change, persists via `StorageAdapter.setLanguagePreference()` and calls `i18next.changeLanguage()`
- Provides `{ language, setLanguage }` to consumers

**AppStateContext:**

- Stores:
  - `generationResult: { promptA: PromptJSON; promptB: PromptJSON; generatedAt: string } | null`
  - `isStale: boolean` — set to `true` when form changes after generation
  - `isDirty: boolean` — tracks whether current form has unsaved changes
- Provides methods:
  - `setGenerationResult(result)`
  - `markAsStale()`
  - `clearResults()`
  - `setDirty(isDirty: boolean)`

**useHistory Hook:**

```typescript
function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  // Load on mount
  // addEntry(formData, promptA, promptB) — generates label, saves, updates state
  // deleteEntry(id) — deletes from storage, updates state
  // getEntry(id) — returns single entry
  // refresh() — re-reads from storage

  return { entries, addEntry, deleteEntry, getEntry };
}
```

**useClipboard Hook:**

```typescript
function useClipboard() {
  const { showToast } = useToast();

  async function copy(json: PromptJSON) {
    const result = await copyToClipboard(json);
    if (result.success) {
      showToast(t("common.copySuccess"), "success");
    } else {
      showToast(t("common.copyError"), "error");
    }
    return result;
  }

  return { copy };
}
```

**Steps:**

1. Create `src/context/ToastContext.tsx` with provider and `useToast()` hook
2. Create `src/context/LanguageContext.tsx` with language persistence
3. Create `src/context/AppStateContext.tsx` with generation results and dirty/stale tracking
4. Create hooks: `useLanguage`, `useDirtyState`, `useGenerationResults`, `useHistory`, `useClipboard`
5. Create barrel exports
6. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Language switches persist to localStorage and change i18next language
- [ ] Generation results tracked with staleness marking
- [ ] Dirty state tracks form modifications
- [ ] History hook provides CRUD with 50-entry limit enforcement
- [ ] Clipboard hook provides copy with toast feedback
- [ ] All hooks are typed correctly
- [ ] `npm run build` passes

---

### Phase 8: App Shell & Layout Components

**Objective:** Build the application shell with responsive layout — desktop multi-panel and mobile tab-based navigation.

**Files to Create:**

- `src/components/layout/AppShell.tsx` — Root layout component
- `src/components/layout/Toolbar.tsx` — Top bar with language switcher, "New Set" button, readiness indicator
- `src/components/layout/DesktopLayout.tsx` — Two-column layout: form+results | history panel
- `src/components/layout/MobileLayout.tsx` — Tab-based navigation: Form | Results | History
- `src/components/layout/MobileTabs.tsx` — Bottom tab bar component
- `src/components/layout/LanguageSwitcher.tsx` — PL/PT toggle button
- `src/components/layout/ReadinessIndicator.tsx` — Shows form completion status
- `src/components/layout/LocalDataNotice.tsx` — Banner about local-only data
- `src/components/layout/index.ts` — Barrel export

**AppShell Logic:**

- Detects viewport breakpoint (Tailwind: `md:` = 768px threshold)
- Renders `DesktopLayout` or `MobileLayout` accordingly
- Wraps everything in context providers (Language, AppState, Toast)
- Contains the global Toast renderer

**Toolbar:**

- Left: App title / logo area
- Center/Right: `LanguageSwitcher`, "Nowy zestaw" button, `ReadinessIndicator`
- "Nowy zestaw" button triggers dirty-state check before resetting form

**DesktopLayout:**

- Main area split: left/center for form + results (scrollable), right for collapsible history drawer
- History panel toggle button on right edge
- Results section below form, always visible

**MobileLayout:**

- Three tabs: Form, Results, History
- Tab state managed locally
- After generation, auto-switch to Results tab
- History tab is fullscreen

**Steps:**

1. Create `AppShell` with responsive breakpoint detection
2. Create `Toolbar` with language switcher, new set button, readiness indicator
3. Create `DesktopLayout` with two-column grid
4. Create `MobileLayout` with tab navigation
5. Create `MobileTabs` bottom navigation bar
6. Create `LanguageSwitcher` (PL/PT toggle)
7. Create `ReadinessIndicator` (connected to form validation state)
8. Create `LocalDataNotice` banner
9. Update `src/App.tsx` to render `AppShell`
10. Update `src/main.tsx` to wrap with providers
11. Verify responsive layout at different breakpoints
12. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Desktop shows multi-column layout with form, results, and collapsible history
- [ ] Mobile shows tab-based navigation with bottom tab bar
- [ ] Language switcher changes UI language immediately
- [ ] "New Set" button checks dirty state before resetting
- [ ] Readiness indicator shows form completion status
- [ ] Local data notice is displayed
- [ ] Layout responds correctly to viewport changes
- [ ] `npm run build` passes

---

### Phase 9: Form — Scene Section

**Objective:** Build the scene configuration section of the form using React Hook Form with Zod resolver.

**Files to Create:**

- `src/components/form/PromptForm.tsx` — Master form component with RHF `useForm` and Zod resolver
- `src/components/form/SceneSection.tsx` — Scene settings (location, framing, lighting, aspect ratio, custom instructions)
- `src/components/form/SelfieHolderSelector.tsx` — Central radio toggle for who holds the camera
- `src/components/form/index.ts` — Barrel export

**PromptForm (Master Form):**

- Uses `useForm<PromptSetFormData>` with `zodResolver(promptSetSchema)`
- Default values: `selfie_holder: 'subject_1'`, `change_level: 'low'`, `aspect_ratio: '9:16'`, all others empty
- Watches form state for dirty-state tracking (connects to `AppStateContext`)
- On submit: calls generator, updates results in context, saves to history, scrolls to results
- Renders all sections in order: Scene → SelfieHolder → Subject 1 → Subject 2 → Text → ChangeLevel → Generate Button

**SceneSection:**

- `location`: HybridSelect with location dictionary
- `framing`: HybridSelect with framing dictionary
- `lighting`: HybridSelect with lighting dictionary
- `aspect_ratio`: RadioGroup with "9:16" and "16:9"
- `custom_instructions`: TextArea (optional)
- All fields use `Controller` from RHF
- Error messages rendered via `FormField`

**SelfieHolderSelector:**

- RadioGroup with two options: "Postać 1" / "Postać 2"
- Positioned above both subject sections
- Connected to `selfie_holder` form field

**Steps:**

1. Create `PromptForm` with `useForm` setup and Zod resolver
2. Create `SceneSection` with all scene fields using shared UI components
3. Create `SelfieHolderSelector` as RadioGroup
4. Wire form dirty tracking to AppStateContext
5. Verify form renders correctly and validates
6. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Scene section renders all fields with correct labels (i18n)
- [ ] HybridSelect shows dictionary options and allows custom values
- [ ] Aspect ratio shows radio options
- [ ] Selfie holder defaults to Subject 1 and can be toggled
- [ ] Form tracks dirty state
- [ ] Validation errors display inline
- [ ] `npm run build` passes

---

### Phase 10: Form — Subject Sections (Characters 1 & 2)

**Objective:** Build the two subject (character) form sections with all character fields.

**Files to Create:**

- `src/components/form/SubjectSection.tsx` — Reusable subject form section (used for both subject_1 and subject_2)

**SubjectSection Props:**

- `subjectKey: 'subject_1' | 'subject_2'` — determines the form field prefix
- `subjectNumber: 1 | 2` — for display labels

**Fields (all using HybridSelect unless noted):**

- `gender`: RadioGroup (female / male)
- `age`: text input (free text number)
- `ethnicity`: HybridSelect with ethnicity dictionary
- `skin_tone`: HybridSelect with skin tone dictionary
- `height`: HybridSelect with height dictionary
- `build`: HybridSelect with build dictionary
- `pose`: HybridSelect with pose dictionary (includes emotion — FR-020)
- `hair_color`: HybridSelect with hair color dictionary
- `hair_length`: HybridSelect with hair length dictionary
- `hair_type_or_style`: HybridSelect with hair style dictionary
- `eyes`: HybridSelect with eye color dictionary
- `upper_clothing`: HybridSelect with upper clothing dictionary (includes "bare chest" / "no upper clothing")
- `lower_clothing`: HybridSelect with lower clothing dictionary
- `prop`: HybridSelect with prop dictionary (optional field)

**Layout:**

- Each SubjectSection is a card/panel with the subject title
- On desktop: both sections expanded side by side or stacked
- On mobile: accordion-style, first expanded by default
- Fields organized in logical groups: basic info → hair → eyes → clothing → prop

**Cross-field validation:**

- When `upper_clothing` changes to "bare chest" or "no upper clothing", trigger re-validation of `text_carrier` via RHF's `trigger('text.text_carrier')`

**Steps:**

1. Create `SubjectSection` component with all character fields
2. Use `Controller` with `name={`${subjectKey}.gender`}` etc. for nested form paths
3. Implement accordion layout for mobile
4. Wire `upper_clothing` change to trigger text_carrier re-validation
5. Render SubjectSection twice in PromptForm (for subject_1 and subject_2)
6. Verify all fields render with correct dictionary options
7. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Both subject sections render with all 14+ fields each
- [ ] Gender is a radio group, age is free text, all others are HybridSelect
- [ ] Changing upper_clothing to bare chest triggers text_carrier validation
- [ ] Sections use i18n labels
- [ ] Prop field is visually marked as optional
- [ ] Mobile shows accordion layout
- [ ] `npm run build` passes

---

### Phase 11: Form — Text, Change Level & Generation

**Objective:** Build the personalized text section, change level selector, and the generate button with readiness logic.

**Files to Create:**

- `src/components/form/TextSection.tsx` — Personalized text and text carrier fields
- `src/components/form/ChangeLevelSection.tsx` — Change level radio group with descriptions
- `src/components/form/GenerateSection.tsx` — Generate button with readiness summary

**TextSection:**

- `personalized_text`: TextArea (optional)
- `text_carrier`: HybridSelect with text carrier dictionary
- Cross-field validation rule: if text_carrier is "upper clothing" and either subject has bare chest, show inline error and block selection. Implementation:
  - Watch `subject_1.upper_clothing` and `subject_2.upper_clothing`
  - If either is in `BARE_CHEST_VALUES`, filter out "upper clothing" from text_carrier options and show warning message
  - If "upper clothing" was already selected, auto-clear it and show notification

**ChangeLevelSection:**

- RadioGroup with three options: low, medium, high
- Each option has a brief description below it explaining the level of variation
- Default: low

**GenerateSection:**

- "Generuj" / "Gerar" button
- Button is disabled when form has validation errors
- Below button: summary of missing/invalid fields if any
- On click: `handleSubmit` from RHF triggers generation
- After successful generation:
  1. Call `generatePromptPair(formData)`
  2. Update `AppStateContext` with results
  3. Save to history via `useHistory.addEntry()`
  4. Scroll to results section
  5. On mobile: switch to Results tab

**Steps:**

1. Create `TextSection` with personalized_text and text_carrier fields
2. Implement cross-field validation for text_carrier + bare chest
3. Create `ChangeLevelSection` with descriptive radio options
4. Create `GenerateSection` with submit button and readiness summary
5. Wire generation flow in `PromptForm`
6. Implement scroll-to-results after generation
7. Verify cross-field validation works correctly
8. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Text carrier shows filtered options when bare chest is selected
- [ ] Warning shows when text_carrier conflicts with bare chest
- [ ] Auto-clear of invalid text_carrier works
- [ ] Change level radio has descriptions
- [ ] Generate button disabled until form is minimally valid
- [ ] Missing fields are listed below generate button
- [ ] Successful generation scrolls to results
- [ ] Mobile switches to results tab after generation
- [ ] `npm run build` passes

---

### Phase 12: Results View

**Objective:** Build the results display showing Prompt A and Prompt B with copy actions and staleness indicator.

**Files to Create:**

- `src/components/results/ResultsView.tsx` — Container for both prompt results
- `src/components/results/PromptResultCard.tsx` — Single prompt JSON display with copy button
- `src/components/results/QuickActions.tsx` — Global copy actions after generation
- `src/components/results/index.ts` — Barrel export

**ResultsView:**

- Reads from `AppStateContext` for generation results
- Empty state: shows message "Wypełnij formularz i kliknij Generuj" with subtle illustration or icon
- After generation: shows two `PromptResultCard` components
- Shows staleness badge when `isStale` is true
- Shows generation timestamp

**PromptResultCard:**

- Title: "Prompt A" / "Prompt B"
- `JsonBlock` component rendering the formatted JSON
- Copy button using `useClipboard` hook
- Copy button shows success/error feedback via toast

**QuickActions:**

- Appears after generation
- "Kopiuj Prompt A" and "Kopiuj Prompt B" as prominent buttons
- These are larger, more prominent copies of the per-card copy buttons

**Staleness Logic:**

- When form changes after generation, `AppStateContext.isStale` becomes true
- Results view shows a `Badge` in yellow/amber: "Wyniki nieaktualne" / "Resultados desatualizados"
- Results remain visible but clearly marked

**Steps:**

1. Create `PromptResultCard` with JSON display and copy button
2. Create `ResultsView` with empty state and populated state
3. Create `QuickActions` with two copy buttons
4. Implement staleness indicator
5. Wire to `AppStateContext`
6. Add scroll target `id="results"` for auto-scroll after generation
7. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Empty state shown before first generation
- [ ] Both prompts displayed after generation
- [ ] JSON is formatted and horizontally scrollable
- [ ] Copy buttons work and show toast feedback
- [ ] Stale badge appears when form changes after generation
- [ ] Results persist on screen when form is modified (don't disappear)
- [ ] Generated timestamp shown
- [ ] `npm run build` passes

---

### Phase 13: History Panel

**Objective:** Build the history panel with list view, detail view, entry actions, and dirty-state protection.

**Files to Create:**

- `src/components/history/HistoryPanel.tsx` — Container panel (drawer on desktop, fullscreen on mobile)
- `src/components/history/HistoryList.tsx` — Scrollable list of history entries
- `src/components/history/HistoryListItem.tsx` — Individual history entry with actions
- `src/components/history/HistoryDetail.tsx` — Full detail view of a single entry
- `src/components/history/HistoryEmptyState.tsx` — Empty state message
- `src/components/history/index.ts` — Barrel export

**HistoryPanel:**

- On desktop: right-side collapsible drawer, toggle button always visible
- On mobile: fullscreen tab view
- Header: "Historia" / "Histórico" title, close button (desktop)
- Shows `HistoryList` or `HistoryEmptyState`
- Footer note: "Dane przechowywane lokalnie" / "Dados armazenados localmente"

**HistoryListItem:**

- Compact card showing:
  - Auto-generated label (location + text preview + change level)
  - Timestamp (relative or formatted date)
- Actions:
  - "Otwórz jako bazę" / "Usar como base" — opens entry as new draft
  - "Kopiuj A" / "Copiar A" — copies Prompt A directly
  - "Kopiuj B" / "Copiar B" — copies Prompt B directly
  - "Usuń" / "Excluir" — deletes entry (with confirmation)
- Clicking the item body opens `HistoryDetail`

**HistoryDetail:**

- Drawer or modal showing full entry details:
  - Entry label and timestamp
  - Full Prompt A JSON in `JsonBlock`
  - Full Prompt B JSON in `JsonBlock`
  - "Kopiuj A", "Kopiuj B" buttons
  - "Użyj jako bazę" / "Usar como base" button
- Close button returns to list

**Dirty State Protection:**

- "Otwórz jako bazę" and "Użyj jako bazę" check `AppStateContext.isDirty`
- If dirty, show `UnsavedChangesDialog` (Modal)
- On confirm: load history entry data into form, clear dirty state, close history
- On cancel: stay in history

**UnsavedChangesDialog:**

- `src/components/history/UnsavedChangesDialog.tsx`
- Modal with:
  - Warning title
  - Description of what will happen
  - "Odrzuć zmiany" / "Descartar alterações" (proceed)
  - "Wróć do formularza" / "Voltar ao formulário" (cancel)

**Delete Confirmation:**

- Inline confirmation or small modal: "Czy na pewno?" / "Tem certeza?"
- Confirm removes entry, updates list
- Cancel dismisses

**Steps:**

1. Create `HistoryEmptyState` component
2. Create `HistoryListItem` with label, timestamp, and action buttons
3. Create `HistoryList` rendering entries
4. Create `HistoryDetail` with JSON blocks and actions
5. Create `UnsavedChangesDialog` modal
6. Create `HistoryPanel` container with drawer/fullscreen behavior
7. Wire "Open as base" action with dirty-state check
8. Wire "Copy A/B" actions with clipboard hook
9. Wire "Delete" with confirmation flow
10. Connect history panel to desktop layout (collapsible drawer) and mobile layout (tab)
11. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] History shows up to 50 entries, newest first
- [ ] Empty state shown when no history entries
- [ ] Entry label shows location, text preview, change level
- [ ] "Copy A/B" from history works without affecting current form
- [ ] "Open as base" checks dirty state and shows confirmation if needed
- [ ] Delete shows confirmation and removes entry
- [ ] History detail shows full JSON for both prompts
- [ ] Desktop: collapsible right drawer; Mobile: fullscreen tab
- [ ] Local data notice displayed
- [ ] `npm run build` passes

---

### Phase 14: Generator Rules Panel

**Objective:** Build the collapsible information panel that explains the auto-injected generator constants.

**Files to Create:**

- `src/components/form/GeneratorRulesPanel.tsx` — Disclosure panel with generator rules

**Content:**

- Uses `Disclosure` component
- Lists 6 rules:
  1. Style: photorealistic (always)
  2. Scene type: selfie mode (always)
  3. Camera: invisible (always)
  4. Negative prompt: injected automatically (show full text on expand?)
  5. Empty optional fields: omitted from JSON
  6. Output language: always English
- Each rule has a brief explanation
- Panel is collapsed by default

**Placement:**

- On desktop: between the form and results section
- On mobile: below the generate button, before results

**Steps:**

1. Create `GeneratorRulesPanel` using `Disclosure` component
2. Add all six rules with i18n labels
3. Place in the form layout between generation and results
4. Verify `npm run build` passes

**Acceptance Criteria:**

- [ ] Panel is collapsed by default
- [ ] All six rules are listed with descriptions
- [ ] Rules text is translated in both languages
- [ ] Panel is keyboard accessible (Enter/Space to toggle)
- [ ] `npm run build` passes

---

### Phase 15: Integration, Polish & Final Assembly

**Objective:** Wire all components together, implement remaining UX details, and ensure the complete application works end-to-end.

**Files to Modify:**

- `src/App.tsx` — Final assembly of all components in AppShell
- `src/main.tsx` — Provider wrapping
- `src/components/layout/AppShell.tsx` — Final integration
- `src/components/form/PromptForm.tsx` — Final wiring
- Various components for edge-case fixes

**Integration Tasks:**

1. **Full Form → Generator → Results flow:**
   - Fill all form fields → click Generate → see both prompts → copy works
   - History entry created automatically

2. **Staleness tracking:**
   - Generate results → change any form field → results show "stale" badge
   - Re-generate → badge disappears

3. **"Nowy zestaw" (New Set) flow:**
   - Click "Nowy zestaw" in toolbar
   - If form is dirty: show UnsavedChangesDialog
   - On confirm: reset form to defaults, clear results, stay on form
   - On cancel: do nothing

4. **History → Form flow:**
   - Open history → select entry → "Open as base"
   - If dirty: confirm dialog → load data into form
   - Clear old results, mark form as not dirty
   - On mobile: switch to Form tab

5. **Language switch:**
   - Toggle PL ↔ PT in toolbar
   - All labels, buttons, messages switch immediately
   - Form values (user data) remain unchanged
   - Generated JSON always English

6. **Error handling:**
   - localStorage full: toast error, results still visible
   - Clipboard blocked: toast error, JSON stays readable
   - Missing required fields: inline errors, disabled generate button

7. **Responsive polish:**
   - Test at 375px, 768px, 1280px widths
   - Mobile bottom tabs working
   - Desktop history drawer toggle working
   - JSON blocks horizontally scrollable

8. **Accessibility audit:**
   - All form fields have labels
   - Focus management on modals
   - Focus returns after dialog close
   - Keyboard navigation throughout
   - Heading hierarchy correct

9. **Performance:**
   - Generation < 1 second (should be instant, it's synchronous)
   - No unnecessary re-renders from context

**Steps:**

1. Wire complete form submission flow end-to-end
2. Test and fix staleness tracking
3. Implement "Nowy zestaw" with dirty guard
4. Test history → form loading flow
5. Test language switching preserves form data
6. Test all error scenarios (storage full, clipboard blocked)
7. Responsive testing and fixes
8. Accessibility testing and fixes
9. Final `npm run build` verification
10. Manual smoke test of all user stories (US-001 through US-019)

**Acceptance Criteria:**

- [ ] Complete flow works: form → generate → Prompt A + B displayed → copy works
- [ ] History: auto-save after generation, view entries, copy from history, delete, open as base
- [ ] Dirty state protection: "Nowy zestaw" and "Open as base" both guarded
- [ ] Language switching works for all UI text without affecting form data or JSON output
- [ ] Stale results badge appears/disappears correctly
- [ ] All error paths show appropriate user feedback
- [ ] Responsive layout works on mobile and desktop
- [ ] All interactive elements keyboard accessible
- [ ] Generate always completes < 1 second
- [ ] `npm run build` and `npm run lint` pass
- [ ] All user stories US-001 through US-019 verified

---

## Open Questions

1. **Exact JSON v1 output format?**
   - **Option A:** Use the structure defined in types/prompt.ts with keys matching PRD field names
   - **Option B:** Different key naming convention for Nano Banana format
   - **Recommendation:** Use Option A with flat key names matching the PRD. If the Nano Banana format has different requirements, this can be adjusted in the generator module without touching UI.

2. **Detailed framing shift mapping for change levels?**
   - **Option A:** Hardcoded mapping object with specific shift pairs per framing value and change level
   - **Option B:** Append descriptive modifiers to framing text (e.g., "close-up selfie" → "close-up selfie, slightly wider angle")
   - **Recommendation:** Use Option B (modifier appending) for MVP as it's more flexible and doesn't require exhaustive mapping of every framing value. Can be refined to Option A post-MVP with user feedback on which shifts produce better images.

3. **Complete negative_prompt wording?**
   - Current proposal covers standard quality/artifact terms
   - **Recommendation:** Ship with the proposed version and adjust based on actual image generation results in the first week of use.

4. **react-i18next vs. lightweight custom solution?**
   - **Option A:** react-i18next (industry standard, interpolation, plurals, namespace support)
   - **Option B:** Custom context + JSON files (lighter, fewer features)
   - **Recommendation:** Use react-i18next — it's well-established, documentation is strong, and the interpolation features are useful for templates with dynamic values (timestamps, subject numbers). Bundle size impact is minimal.

## Risks & Mitigation

- **Risk:** No finalized JSON v1 spec from stakeholders
  - **Mitigation:** Design the generator module as a single, isolated function. If the output format changes, only `src/lib/generator.ts` needs updating.

- **Risk:** Dictionary options may not produce optimal images
  - **Mitigation:** Dictionaries are stored as simple typed constants in `src/data/dictionaries.ts` — easy to update without touching component logic. Users can always type custom values.

- **Risk:** localStorage quota exceeded or cleared by browser
  - **Mitigation:** All storage operations wrapped in try-catch with structured error responses. UI degrades gracefully: generation and copy still work, only history persistence fails.

- **Risk:** Clipboard API not available in all contexts (HTTP, iframe restrictions)
  - **Mitigation:** Toast error message + JSON remains visible on screen for manual copy (select all).

- **Risk:** Cross-field validation (text_carrier + bare chest) may confuse users
  - **Mitigation:** Immediate inline feedback when the conflict occurs, automatic clearing of invalid selection, clear warning message explaining why.

- **Risk:** Tailwind CSS not installed yet — first use may need configuration refinement
  - **Mitigation:** Phase 1 includes explicit Tailwind setup and verification before any component work begins.

## Success Criteria

- [ ] User can configure two characters with all PRD-required fields
- [ ] User can generate Prompt A and Prompt B with one click
- [ ] JSON output is always English, formatted, and deterministic
- [ ] User can copy each prompt to clipboard with one click
- [ ] History stores up to 50 entries with CRUD operations
- [ ] History entries can be reopened as form drafts
- [ ] UI works fully in Polish and Portuguese
- [ ] Responsive layout works on mobile (375px+) and desktop (1024px+)
- [ ] Cross-field validation (text_carrier + bare chest) enforced
- [ ] All stale/dirty state indicators work correctly
- [ ] No runtime errors in console during normal usage
- [ ] `npm run build` produces deployable static output
- [ ] All 19 user stories (US-001 through US-019) are satisfied

## Notes for Atlas

1. **Install dependencies first:** Phase 1 must complete before any other phase. Run `npm install` with all listed packages.

2. **Phase order is strict for 1→2→3→4, then flexible:** Phases 1-4 are sequential (each depends on prior). Phases 5-7 can be partially parallelized. Phases 8-14 can be worked in order but some can overlap. Phase 15 must be last.

3. **Test incrementally:** After each phase, run `npm run build` to verify no TypeScript errors. After Phase 8+, verify `npm run dev` shows the expected UI.

4. **Translation completeness:** Phase 5 creates translations. As new UI text is added in later phases, update both `pl.ts` and `pt.ts` immediately. Don't leave "TODO" strings.

5. **Form architecture:** The entire form lives in one `useForm` call in `PromptForm.tsx`. Subsections receive form context via `useFormContext` or explicit `control`/`register` prop passing. Do not create multiple form instances.

6. **Tailwind only:** No custom CSS files after Phase 1. All styling via Tailwind utility classes. For repeated patterns, use Tailwind's `@apply` only if a component truly needs extraction.

7. **React 19.2 patterns:** Use direct `ref` props instead of `forwardRef`. Use `startTransition` for non-urgent updates (e.g., marking staleness, history refresh). Do not import `React` for JSX.

8. **No router needed:** The entire app lives at `/`. Desktop/mobile layout differences are handled by responsive CSS and state (mobile tabs). No React Router needed.

9. **Security:** All user inputs are treated as plain text. Never render form values as HTML. The `JsonBlock` component must escape/serialize values, not interpolate them into markup.

10. **The copilot-instructions.md file** in `.github/` has detailed React 19.2 guidance, performance rules, and component patterns that must be followed during implementation.
