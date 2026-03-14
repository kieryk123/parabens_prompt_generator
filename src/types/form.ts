import { z } from "zod";
import { BARE_CHEST_VALUES } from "../data/constants";

export type Gender = "female" | "male";
export type ChangeLevel = "low" | "medium" | "high";
export type SelfieHolder = "subject_1" | "subject_2";

export interface SubjectFormData {
  gender: Gender;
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
  prop?: string;
}

export interface SceneFormData {
  location: string;
  framing: string;
  lighting: string;
  aspect_ratio: "9:16" | "16:9";
  custom_instructions?: string;
}

export interface TextFormData {
  personalized_text?: string;
  text_carrier?: string;
}

export interface PromptSetFormData {
  scene: SceneFormData;
  selfie_holder: SelfieHolder;
  subject_1: SubjectFormData;
  subject_2: SubjectFormData;
  text: TextFormData;
  change_level: ChangeLevel;
}

const subjectSchema = z.object({
  gender: z.enum(["female", "male"]),
  age: z.string().min(1, "Age is required"),
  ethnicity: z.string().min(1, "Ethnicity is required"),
  skin_tone: z.string().min(1, "Skin tone is required"),
  height: z.string().min(1, "Height is required"),
  build: z.string().min(1, "Build is required"),
  pose: z.string().min(1, "Pose is required"),
  hair_color: z.string().min(1, "Hair color is required"),
  hair_length: z.string().min(1, "Hair length is required"),
  hair_type_or_style: z.string().min(1, "Hair type or style is required"),
  eyes: z.string().min(1, "Eye color is required"),
  upper_clothing: z.string().min(1, "Upper clothing is required"),
  lower_clothing: z.string().min(1, "Lower clothing is required"),
  prop: z.string().optional(),
});

const sceneSchema = z.object({
  location: z.string().min(1, "Location is required"),
  framing: z.string().min(1, "Framing is required"),
  lighting: z.string().min(1, "Lighting is required"),
  aspect_ratio: z.enum(["9:16", "16:9"]),
  custom_instructions: z.string().optional(),
});

const textSchema = z.object({
  personalized_text: z.string().optional(),
  text_carrier: z.string().optional(),
});

export const promptSetFormSchema = z
  .object({
    scene: sceneSchema,
    selfie_holder: z.enum(["subject_1", "subject_2"]),
    subject_1: subjectSchema,
    subject_2: subjectSchema,
    text: textSchema,
    change_level: z.enum(["low", "medium", "high"]),
  })
  // FR-026: text_carrier "upper clothing" is invalid if either subject wears bare chest / no upper clothing
  .refine(
    (data) => {
      if (data.text.text_carrier !== "upper clothing") return true;
      const s1Bare = (BARE_CHEST_VALUES as readonly string[]).includes(
        data.subject_1.upper_clothing,
      );
      const s2Bare = (BARE_CHEST_VALUES as readonly string[]).includes(
        data.subject_2.upper_clothing,
      );
      return !s1Bare && !s2Bare;
    },
    {
      message:
        'Cannot place text on "upper clothing" when a subject is wearing bare chest or no upper clothing',
      path: ["text", "text_carrier"],
    },
  );

export type PromptSetFormValues = z.infer<typeof promptSetFormSchema>;
