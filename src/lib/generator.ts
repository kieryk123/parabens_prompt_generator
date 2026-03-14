import {
  BARE_CHEST_VALUES,
  DEFAULT_CAMERA_VISIBLE,
  DEFAULT_SCENE_TYPE,
  DEFAULT_STYLE,
  NEGATIVE_PROMPT,
} from "@/data/constants";
import type {
  ChangeLevel,
  PromptSetFormData,
  SubjectFormData,
} from "@/types/form";
import type { PromptJSON, PromptPair, PromptSubject } from "@/types/prompt";

// ---------------------------------------------------------------------------
// Framing shifts: deterministic mapping keyed by change_level then framing
// ---------------------------------------------------------------------------

const FRAMING_SHIFTS: Record<ChangeLevel, Record<string, string>> = {
  low: {
    "close-up selfie": "close-up selfie",
    "medium shot selfie": "medium shot selfie",
    "wide selfie": "wide selfie",
    "upper body selfie": "upper body selfie",
    "full body selfie": "full body selfie",
  },
  medium: {
    "close-up selfie": "medium shot selfie",
    "medium shot selfie": "upper body selfie",
    "wide selfie": "medium shot selfie",
    "upper body selfie": "medium shot selfie",
    "full body selfie": "upper body selfie",
  },
  high: {
    "close-up selfie": "wide selfie",
    "medium shot selfie": "full body selfie",
    "wide selfie": "close-up selfie",
    "upper body selfie": "full body selfie",
    "full body selfie": "close-up selfie",
  },
};

const POSE_MODIFIERS: Record<ChangeLevel, string> = {
  low: ", with a very slight natural shift in posture",
  medium: ", with a moderate natural shift in posture and arm position",
  high: ", with a noticeably different body angle and arm position",
};

const CUSTOM_INSTRUCTIONS_SUFFIX: Record<ChangeLevel, string> = {
  low: "very subtle variation in body position",
  medium: "moderate variation in poses and framing",
  high: "noticeable variation in composition and body positioning",
};

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

type PlainObject = Record<string, unknown>;

/**
 * Recursively remove keys whose value is undefined, null, or empty string.
 * Returns a new object; does not mutate the input.
 */
export function stripEmptyFields<T extends PlainObject>(obj: T): Partial<T> {
  const result: PlainObject = {};
  for (const key of Object.keys(obj) as (keyof T)[]) {
    const value = obj[key];
    if (value === undefined || value === null || value === "") continue;
    if (typeof value === "object" && !Array.isArray(value)) {
      const stripped = stripEmptyFields(value as PlainObject);
      result[key as string] = stripped;
    } else {
      result[key as string] = value;
    }
  }
  return result as Partial<T>;
}

/**
 * Generate a short human-readable label for a history entry.
 * Format: "{location} • {personalized_text_preview} • {change_level}"
 * Truncated to ~60 chars.
 */
export function generateEntryLabel(formData: PromptSetFormData): string {
  const parts: string[] = [formData.scene.location];

  if (formData.text.personalized_text) {
    const preview =
      formData.text.personalized_text.length > 20
        ? formData.text.personalized_text.slice(0, 20) + "…"
        : formData.text.personalized_text;
    parts.push(preview);
  }

  parts.push(formData.change_level);

  const label = parts.join(" • ");
  return label.length > 60 ? label.slice(0, 59) + "…" : label;
}

// ---------------------------------------------------------------------------
// Subject builder helpers
// ---------------------------------------------------------------------------

function buildSubject(
  subjectData: SubjectFormData,
  isSelfieHolder: boolean,
): PromptSubject {
  return {
    gender: subjectData.gender,
    age: subjectData.age,
    ethnicity: subjectData.ethnicity,
    skin_tone: subjectData.skin_tone,
    height: subjectData.height,
    build: subjectData.build,
    pose: subjectData.pose,
    hair_color: subjectData.hair_color,
    hair_length: subjectData.hair_length,
    hair_type_or_style: subjectData.hair_type_or_style,
    eyes: subjectData.eyes,
    upper_clothing: subjectData.upper_clothing,
    lower_clothing: subjectData.lower_clothing,
    is_selfie_holder: isSelfieHolder,
    ...(subjectData.prop ? { prop: subjectData.prop } : {}),
  };
}

// ---------------------------------------------------------------------------
// Prompt A builder
// ---------------------------------------------------------------------------

function buildPromptA(formData: PromptSetFormData): PromptJSON {
  const { scene, selfie_holder, subject_1, subject_2, text } = formData;
  const { text_carrier, personalized_text } = text;

  // Branch is determined solely by text_carrier, not by whether personalized_text is set.
  const isUpperClothing = text_carrier === "upper clothing";

  if (isUpperClothing) {
    const s1Bare = (BARE_CHEST_VALUES as readonly string[]).includes(
      subject_1.upper_clothing,
    );
    const s2Bare = (BARE_CHEST_VALUES as readonly string[]).includes(
      subject_2.upper_clothing,
    );
    if (s1Bare || s2Bare) {
      throw new Error(
        'Cannot place text on "upper clothing" when a subject is wearing bare chest or no upper clothing',
      );
    }
  }

  const sub1 = buildSubject(subject_1, selfie_holder === "subject_1");
  const sub2 = buildSubject(subject_2, selfie_holder === "subject_2");

  if (isUpperClothing && personalized_text) {
    sub1.text_on_clothing = personalized_text;
    sub2.text_on_clothing = personalized_text;
  }

  const prompt: PromptJSON = {
    style: DEFAULT_STYLE,
    scene_type: DEFAULT_SCENE_TYPE,
    camera_visible: DEFAULT_CAMERA_VISIBLE,
    location: scene.location,
    framing: scene.framing,
    lighting: scene.lighting,
    aspect_ratio: scene.aspect_ratio,
    subject_1: sub1,
    subject_2: sub2,
    negative_prompt: NEGATIVE_PROMPT,
  };

  if (!isUpperClothing) {
    if (personalized_text) prompt.personalized_text = personalized_text;
    if (text_carrier) prompt.text_carrier = text_carrier;
  }

  if (scene.custom_instructions) {
    prompt.custom_instructions = scene.custom_instructions;
  }

  return stripEmptyFields(
    prompt as unknown as PlainObject,
  ) as unknown as PromptJSON;
}

// Deterministic fallbacks for framing values not present in FRAMING_SHIFTS.
// Used for medium/high so custom framing values are still visibly altered.
const FRAMING_FALLBACKS: Partial<Record<ChangeLevel, string>> = {
  medium: "medium shot selfie",
  high: "full body selfie",
};

// ---------------------------------------------------------------------------
// Prompt B builder (deep clone of A + deterministic modifications)
// ---------------------------------------------------------------------------

function buildPromptB(
  promptA: PromptJSON,
  formData: PromptSetFormData,
): PromptJSON {
  const { change_level, scene } = formData;

  const promptB: PromptJSON = structuredClone(promptA);

  // Deterministic framing shift; unknown custom values fall back to the
  // level-specific default so medium/high always produce a different framing.
  const framingShifts = FRAMING_SHIFTS[change_level];
  promptB.framing =
    framingShifts[scene.framing] ??
    FRAMING_FALLBACKS[change_level] ??
    scene.framing;

  // Append pose modifiers to both subjects
  const poseModifier = POSE_MODIFIERS[change_level];
  promptB.subject_1 = {
    ...promptB.subject_1,
    pose: promptB.subject_1.pose + poseModifier,
  };
  promptB.subject_2 = {
    ...promptB.subject_2,
    pose: promptB.subject_2.pose + poseModifier,
  };

  // Append deterministic suffix to custom_instructions
  const suffix = CUSTOM_INSTRUCTIONS_SUFFIX[change_level];
  promptB.custom_instructions = promptB.custom_instructions
    ? `${promptB.custom_instructions}. ${suffix}`
    : suffix;

  return promptB;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function generatePromptPair(formData: PromptSetFormData): PromptPair {
  const promptA = buildPromptA(formData);
  const promptB = buildPromptB(promptA, formData);
  return { promptA, promptB };
}
