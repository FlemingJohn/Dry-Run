import type { Settings } from "../../shared/types/settings";
import { readDefaultModelId } from "../ai/modelList";

const settingsKey = "settings";

export function createDefaultSettings(): Settings {
  return {
    whiteboardEnabled: true,
    site: "leetcode",
    model: readDefaultModelId(),
    apiKey: "",
    language: "english",
  };
}

export async function readSettings(): Promise<Settings> {
  const stored = await chrome.storage.local.get(settingsKey);
  const defaults = createDefaultSettings();
  const savedSettings = stored[settingsKey];
  if (savedSettings === undefined) {
    return defaults;
  }
  return { ...defaults, ...savedSettings };
}

export async function saveSettings(settings: Settings): Promise<void> {
  await chrome.storage.local.set({ [settingsKey]: settings });
}
