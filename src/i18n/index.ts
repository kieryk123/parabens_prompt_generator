import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import pl from "./locales/pl";
import pt from "./locales/pt";
import "./types";
import { getLanguagePreference } from "../lib/storage";

i18n.use(initReactI18next).init({
  resources: {
    pl: { translation: pl },
    pt: { translation: pt },
  },
  lng: getLanguagePreference(),
  fallbackLng: "pl",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
