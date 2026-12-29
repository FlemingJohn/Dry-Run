import { useEffect, useState } from "react";
import type { SettingName, Settings } from "../types/settings";
import type { SettingsState } from "../interfaces/SettingsState";
import { readSettings, saveSettings } from "../../services/storage/settingsStorage";

export function useSettings(): SettingsState {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(loadSettings, []);

  function loadSettings() {
    readSettings().then(setSettings);
  }

  function updateSetting<Name extends SettingName>(name: Name, value: Settings[Name]) {
    if (settings === null) {
      return;
    }
    const updatedSettings: Settings = { ...settings };
    updatedSettings[name] = value;
    setSettings(updatedSettings);
    saveSettings(updatedSettings);
  }

  return { settings, updateSetting };
}
