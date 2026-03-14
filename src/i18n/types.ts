import type pl from "./locales/pl";

type DeepStringValues<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends Record<string, unknown>
      ? DeepStringValues<T[K]>
      : T[K];
};

export type TranslationSchema = DeepStringValues<typeof pl>;

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      translation: TranslationSchema;
    };
  }
}
