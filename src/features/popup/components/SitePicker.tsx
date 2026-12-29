import type { SitePickerProps } from "../interfaces/SitePickerProps";

export function SitePicker(props: SitePickerProps) {
  function chooseLeetCode() {
    props.onChange("leetcode");
  }

  return (
    <fieldset className="site-picker">
      <legend className="site-picker-legend">Site</legend>
      <button
        className="site-picker-option"
        type="button"
        aria-pressed={props.site === "leetcode"}
        onClick={chooseLeetCode}
      >
        LeetCode
      </button>
      <button className="site-picker-option" type="button" aria-pressed={false} disabled>
        HackerRank <span className="site-picker-soon">soon</span>
      </button>
    </fieldset>
  );
}
