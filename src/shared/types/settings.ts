export type SiteName = "leetcode" | "hackerrank";

export type NoteLanguage = "english" | "tamil";

export interface Settings {
  whiteboardEnabled: boolean;
  site: SiteName;
  model: string;
  apiKey: string;
  language: NoteLanguage;
}

export type SettingName = keyof Settings;
