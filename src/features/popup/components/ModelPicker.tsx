import type { ChangeEvent, ReactNode } from "react";
import type { ModelPickerProps } from "../interfaces/ModelPickerProps";

export function ModelPicker(props: ModelPickerProps) {
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    props.onChange(event.target.value);
  }

  const options: ReactNode[] = [];
  let selectedDescription = "";
  for (const model of props.models) {
    options.push(
      <option key={model.id} value={model.id}>
        {model.label}
      </option>,
    );
    if (model.id === props.selectedModelId) {
      selectedDescription = model.description;
    }
  }

  return (
    <label className="model-picker">
      <span className="model-picker-label">Model</span>
      <select className="model-picker-select" value={props.selectedModelId} onChange={handleChange}>
        {options}
      </select>
      <span className="model-picker-hint">{selectedDescription}</span>
    </label>
  );
}
