import { describe, it, expect } from "vitest";
import {
  generatePromptPair,
  generateEntryLabel,
  stripEmptyFields,
} from "./generator";
import type { PromptSetFormData } from "../types/form";

const BASE_FORM: PromptSetFormData = {
  scene: {
    location: "beach",
    framing: "close-up selfie",
    lighting: "natural daylight",
    aspect_ratio: "9:16",
  },
  selfie_holder: "subject_1",
  subject_1: {
    gender: "female",
    age: "28",
    ethnicity: "caucasian",
    skin_tone: "fair",
    height: "5'6\"",
    build: "slim",
    pose: "smiling",
    hair_color: "blonde",
    hair_length: "long",
    hair_type_or_style: "straight",
    eyes: "blue",
    upper_clothing: "white t-shirt",
    lower_clothing: "jeans",
  },
  subject_2: {
    gender: "male",
    age: "30",
    ethnicity: "latin_american",
    skin_tone: "olive",
    height: "6'0\"",
    build: "athletic",
    pose: "laughing",
    hair_color: "dark_brown",
    hair_length: "short",
    hair_type_or_style: "straight",
    eyes: "brown",
    upper_clothing: "polo shirt",
    lower_clothing: "khaki trousers",
  },
  text: {},
  change_level: "low",
};

describe("generatePromptPair", () => {
  it("generates both promptA and promptB", () => {
    const { promptA, promptB } = generatePromptPair(BASE_FORM);
    expect(promptA).toBeDefined();
    expect(promptB).toBeDefined();
  });

  it("promptA has correct scene and subjects", () => {
    const { promptA } = generatePromptPair(BASE_FORM);
    expect(promptA.location).toBe("beach");
    expect(promptA.framing).toBe("close-up selfie");
    expect(promptA.lighting).toBe("natural daylight");
    expect(promptA.subject_1.is_selfie_holder).toBe(true);
    expect(promptA.subject_2.is_selfie_holder).toBe(false);
  });

  it("uses photorealistic style and selfie scene type", () => {
    const { promptA } = generatePromptPair(BASE_FORM);
    expect(promptA.style).toBe("photorealistic");
    expect(promptA.scene_type).toBe("selfie");
    expect(promptA.camera_visible).toBe(false);
  });

  it("promptB low change level keeps same framing", () => {
    const { promptA, promptB } = generatePromptPair(BASE_FORM);
    expect(promptB.framing).toBe(promptA.framing);
  });

  it("promptB medium change level shifts framing", () => {
    const mediumForm: PromptSetFormData = {
      ...BASE_FORM,
      change_level: "medium",
    };
    const { promptA, promptB } = generatePromptPair(mediumForm);
    expect(promptB.framing).not.toBe(promptA.framing);
  });

  it("promptB appends pose modifier to both subjects", () => {
    const { promptA, promptB } = generatePromptPair(BASE_FORM);
    expect(promptB.subject_1.pose).toContain(promptA.subject_1.pose);
    expect(promptB.subject_2.pose).toContain(promptA.subject_2.pose);
    expect(promptB.subject_1.pose.length).toBeGreaterThan(
      promptA.subject_1.pose.length,
    );
  });

  it("throws when text_carrier is upper clothing and a subject has bare chest", () => {
    const invalidForm: PromptSetFormData = {
      ...BASE_FORM,
      subject_1: { ...BASE_FORM.subject_1, upper_clothing: "bare chest" },
      text: {
        text_carrier: "upper clothing",
        personalized_text: "Happy Birthday!",
      },
    };
    expect(() => generatePromptPair(invalidForm)).toThrow();
  });

  it("includes personalized_text on clothing when text_carrier is upper clothing", () => {
    const form: PromptSetFormData = {
      ...BASE_FORM,
      text: {
        text_carrier: "upper clothing",
        personalized_text: "Happy Birthday Ana!",
      },
    };
    const { promptA } = generatePromptPair(form);
    expect(promptA.subject_1.text_on_clothing).toBe("Happy Birthday Ana!");
    expect(promptA.subject_2.text_on_clothing).toBe("Happy Birthday Ana!");
  });

  it("omits personalized_text/text_carrier keys when not upper clothing", () => {
    const form: PromptSetFormData = {
      ...BASE_FORM,
      text: { text_carrier: "cake", personalized_text: "Parabens!" },
    };
    const { promptA } = generatePromptPair(form);
    const a = promptA as unknown as Record<string, unknown>;
    expect(a["text_on_clothing"]).toBeUndefined();
    expect(a["text_carrier"]).toBe("cake");
    expect(a["personalized_text"]).toBe("Parabens!");
  });
});

describe("stripEmptyFields", () => {
  it("removes empty string values", () => {
    const result = stripEmptyFields({ a: "hello", b: "", c: "world" });
    expect(result).toEqual({ a: "hello", c: "world" });
  });

  it("removes null and undefined values", () => {
    const result = stripEmptyFields({ a: "ok", b: null, c: undefined });
    expect(result).toEqual({ a: "ok" });
  });

  it("recursively strips nested objects", () => {
    const result = stripEmptyFields({
      outer: { inner: "", keep: "yes" },
      top: "value",
    });
    expect(result).toEqual({ outer: { keep: "yes" }, top: "value" });
  });
});

describe("generateEntryLabel", () => {
  it("includes location, text preview, and change level", () => {
    const form: PromptSetFormData = {
      ...BASE_FORM,
      text: { personalized_text: "Happy Birthday!" },
      change_level: "medium",
    };
    const label = generateEntryLabel(form);
    expect(label).toContain("beach");
    expect(label).toContain("Happy Birthday!");
    expect(label).toContain("medium");
  });

  it("truncates long labels", () => {
    const form: PromptSetFormData = {
      ...BASE_FORM,
      scene: { ...BASE_FORM.scene, location: "a".repeat(80) },
      text: {},
    };
    const label = generateEntryLabel(form);
    expect(label.length).toBeLessThanOrEqual(60);
  });
});
