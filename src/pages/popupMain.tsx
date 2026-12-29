import { createRoot } from "react-dom/client";
import { PopupApp } from "../features/popup/components/PopupApp";
import "../shared/styles/theme.css";
import "../features/popup/styles/PopupApp.css";
import "../features/popup/styles/WhiteboardSwitch.css";
import "../features/popup/styles/SitePicker.css";
import "../features/popup/styles/ModelPicker.css";
import "../features/popup/styles/ApiKeyField.css";
import "../features/popup/styles/LanguagePicker.css";

const popupRoot = document.getElementById("popup-root");

if (popupRoot !== null) {
  createRoot(popupRoot).render(<PopupApp />);
}
