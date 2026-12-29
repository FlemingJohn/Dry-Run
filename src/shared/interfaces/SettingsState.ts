import type { SettingName, Settings } from "../types/settings";

export interface SettingsState {
  settings: Settings | null;
  updateSetting: <Name extends SettingName>(name: Name, value: Settings[Name]) => void;
}
