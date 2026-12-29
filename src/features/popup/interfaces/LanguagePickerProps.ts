import type { NoteLanguage } from "../../../shared/types/settings";

export interface LanguagePickerProps {
  language: NoteLanguage;
  onChange: (language: NoteLanguage) => void;
}
