export interface PromptSubject {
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

export interface PromptJSON {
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

export interface PromptPair {
  promptA: PromptJSON;
  promptB: PromptJSON;
}
