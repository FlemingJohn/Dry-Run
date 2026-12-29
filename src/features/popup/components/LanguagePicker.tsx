import type { LanguagePickerProps } from "../interfaces/LanguagePickerProps";

export function LanguagePicker(props: LanguagePickerProps) {
  function chooseEnglish() {
    props.onChange("english");
  }

  function chooseTamil() {
    props.onChange("tamil");
  }

  return (
    <fieldset className="language-picker">
      <legend className="language-picker-legend">Explain in</legend>
      <button
        className="language-picker-option"
        type="button"
        aria-pressed={props.language === "english"}
        onClick={chooseEnglish}
      >
        English
      </button>
      <button
        className="language-picker-option"
        type="button"
        aria-pressed={props.language === "tamil"}
        onClick={chooseTamil}
      >
        தமிழ்
      </button>
    </fieldset>
  );
}
