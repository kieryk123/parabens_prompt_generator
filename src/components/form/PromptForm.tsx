import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import {
  type PromptSetFormValues,
  type PromptSetFormData,
  promptSetFormSchema,
} from "@/types";
import { useFormReadiness } from "@/hooks/useFormReadiness";
import { useDirtyState } from "@/hooks/useDirtyState";
import { useGenerationResults } from "@/hooks/useGenerationResults";
import { useHistoryContext } from "@/context/HistoryContext";
import { useToast } from "@/context/toast-context";
import { generatePromptPair } from "@/lib";
import { SceneSection } from "./SceneSection";
import { SelfieHolderSelector } from "./SelfieHolderSelector";
import { SubjectSection } from "./SubjectSection";
import { TextSection } from "./TextSection";
import { ChangeLevelSection } from "./ChangeLevelSection";
import { GenerateSection } from "./GenerateSection";

const SUBJECT_DEFAULTS = {
  gender: "female" as const,
  age: "",
  ethnicity: "",
  skin_tone: "",
  height: "",
  build: "",
  pose: "",
  hair_color: "",
  hair_length: "",
  hair_type_or_style: "",
  eyes: "",
  upper_clothing: "",
  lower_clothing: "",
  prop: undefined,
};

const FORM_DEFAULTS: PromptSetFormValues = {
  scene: {
    location: "",
    framing: "",
    lighting: "",
    aspect_ratio: "9:16",
    custom_instructions: "",
  },
  selfie_holder: "subject_1",
  subject_1: { ...SUBJECT_DEFAULTS },
  subject_2: { ...SUBJECT_DEFAULTS },
  text: {
    personalized_text: "",
    text_carrier: "",
  },
  change_level: "low",
};

// Required field counts: scene (3) + subject×2 (12 each) = 27 total
const SCENE_REQUIRED = 3;
const SUBJECT_REQUIRED = 12;
const TOTAL_REQUIRED = SCENE_REQUIRED + SUBJECT_REQUIRED * 2;

export function PromptForm() {
  const { t } = useTranslation();
  const { setFormReadiness, resetNonce, consumePendingFormData } =
    useFormReadiness();
  const { setDirty } = useDirtyState();
  const { setGenerationResult } = useGenerationResults();
  const { addEntry } = useHistoryContext();
  const { showToast } = useToast();

  const {
    control,
    reset,
    trigger,
    setValue,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting, isValid },
  } = useForm<PromptSetFormValues>({
    resolver: zodResolver(promptSetFormSchema),
    defaultValues: FORM_DEFAULTS,
    mode: "onBlur",
  });

  // Reset when the user requests a new prompt set (or loads from history)
  const prevResetNonceRef = useRef(resetNonce);
  useEffect(() => {
    if (prevResetNonceRef.current === resetNonce) return;
    prevResetNonceRef.current = resetNonce;
    const pending = consumePendingFormData();
    reset(pending ?? FORM_DEFAULTS);
  }, [resetNonce, reset, consumePendingFormData]);

  // Sync RHF dirty state to AppStateContext
  useEffect(() => {
    setDirty(isDirty);
  }, [isDirty, setDirty]);

  // Watch all required fields for readiness computation
  const watchedRequired = useWatch({
    control,
    name: [
      "scene.location",
      "scene.framing",
      "scene.lighting",
      "subject_1.age",
      "subject_1.ethnicity",
      "subject_1.skin_tone",
      "subject_1.height",
      "subject_1.build",
      "subject_1.pose",
      "subject_1.hair_color",
      "subject_1.hair_length",
      "subject_1.hair_type_or_style",
      "subject_1.eyes",
      "subject_1.upper_clothing",
      "subject_1.lower_clothing",
      "subject_2.age",
      "subject_2.ethnicity",
      "subject_2.skin_tone",
      "subject_2.height",
      "subject_2.build",
      "subject_2.pose",
      "subject_2.hair_color",
      "subject_2.hair_length",
      "subject_2.hair_type_or_style",
      "subject_2.eyes",
      "subject_2.upper_clothing",
      "subject_2.lower_clothing",
    ],
  }) as unknown[];

  const isFilled = (v: unknown) => typeof v === "string" && v.trim() !== "";
  const sceneCompleted = watchedRequired.slice(0, 3).filter(isFilled).length;
  const subject1Completed = watchedRequired
    .slice(3, 15)
    .filter(isFilled).length;
  const subject2Completed = watchedRequired
    .slice(15, 27)
    .filter(isFilled).length;
  const totalCompleted = sceneCompleted + subject1Completed + subject2Completed;

  useEffect(() => {
    setFormReadiness(TOTAL_REQUIRED, totalCompleted);
  }, [totalCompleted, setFormReadiness]);

  const isFormReady = totalCompleted === TOTAL_REQUIRED;

  const sectionReadiness = [
    {
      label: t("form.sections.scene"),
      isComplete: sceneCompleted === SCENE_REQUIRED,
    },
    {
      label: t("form.sections.subject1"),
      isComplete: subject1Completed === SUBJECT_REQUIRED,
    },
    {
      label: t("form.sections.subject2"),
      isComplete: subject2Completed === SUBJECT_REQUIRED,
    },
  ];

  const onSubmit = (data: PromptSetFormValues) => {
    try {
      const { promptA, promptB } = generatePromptPair(
        data as unknown as PromptSetFormData,
      );
      const generatedAt = new Date().toISOString();
      setGenerationResult({ promptA, promptB, generatedAt });
      const saveResult = addEntry(
        data as unknown as PromptSetFormData,
        promptA,
        promptB,
      );
      if (!saveResult.success) {
        showToast(t("common.storageError"), "error");
      }
      // Reset RHF defaults to the just-submitted snapshot so isDirty becomes
      // false immediately. Without this, the dirty-sync effect fires with
      // isDirty=true (still relative to FORM_DEFAULTS) and marks results stale
      // right after generation.
      reset(data);
      requestAnimationFrame(() => {
        document
          .getElementById("results")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (err) {
      console.error("Prompt generation failed:", err);
      showToast(t("common.generateError"), "error");
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 p-6"
    >
      <SceneSection control={control} errors={errors} />
      <SelfieHolderSelector control={control} errors={errors} />

      <SubjectSection
        subjectKey="subject_1"
        subjectNumber={1}
        control={control}
        errors={errors}
        trigger={trigger}
        defaultOpen
      />
      <SubjectSection
        subjectKey="subject_2"
        subjectNumber={2}
        control={control}
        errors={errors}
        trigger={trigger}
      />

      <TextSection control={control} errors={errors} setValue={setValue} />
      <ChangeLevelSection control={control} errors={errors} />
      <GenerateSection
        isReady={isFormReady}
        isFormValid={isValid}
        isSubmitting={isSubmitting}
        sectionReadiness={sectionReadiness}
      />
    </form>
  );
}
