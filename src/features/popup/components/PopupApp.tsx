import type { NoteLanguage, SiteName } from "../../../shared/types/settings";
import { useSettings } from "../../../shared/hooks/useSettings";
import { useModelOptions } from "../hooks/useModelOptions";
import { WhiteboardSwitch } from "./WhiteboardSwitch";
import { SitePicker } from "./SitePicker";
import { ModelPicker } from "./ModelPicker";
import { ApiKeyField } from "./ApiKeyField";
import { LanguagePicker } from "./LanguagePicker";

export function PopupApp() {
  const settingsState = useSettings();
  const models = useModelOptions();
  const settings = settingsState.settings;

  function changeWhiteboard(enabled: boolean) {
    settingsState.updateSetting("whiteboardEnabled", enabled);
  }

  function changeSite(site: SiteName) {
    settingsState.updateSetting("site", site);
  }

  function changeModel(modelId: string) {
    settingsState.updateSetting("model", modelId);
  }

  function changeApiKey(apiKey: string) {
    settingsState.updateSetting("apiKey", apiKey);
  }

  function changeLanguage(language: NoteLanguage) {
    settingsState.updateSetting("language", language);
  }

  if (settings === null) {
    return (
      <main className="popup-app">
        <p className="popup-loading">Loading settings…</p>
      </main>
    );
  }

  return (
    <main className="popup-app">
      <header className="popup-header">
        <h1 className="popup-title">DryRun</h1>
        <p className="popup-subtitle">A whiteboard tab that explains your code step by step</p>
      </header>
      <WhiteboardSwitch enabled={settings.whiteboardEnabled} onChange={changeWhiteboard} />
      <SitePicker site={settings.site} onChange={changeSite} />
      <ModelPicker models={models} selectedModelId={settings.model} onChange={changeModel} />
      <ApiKeyField apiKey={settings.apiKey} onChange={changeApiKey} />
      <LanguagePicker language={settings.language} onChange={changeLanguage} />
      <p className="popup-footnote">Your key stays in this browser and is sent only to Anthropic. Reload the LeetCode tab after changing settings.</p>
    </main>
  );
}
