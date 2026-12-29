import { useState } from "react";
import type { ChangeEvent } from "react";
import type { ApiKeyFieldProps } from "../interfaces/ApiKeyFieldProps";

export function ApiKeyField(props: ApiKeyFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    props.onChange(event.target.value.trim());
  }

  function toggleVisibility() {
    setIsVisible(!isVisible);
  }

  return (
    <div className="api-key-field">
      <label className="api-key-field-label" htmlFor="api-key-input">
        Anthropic API key
      </label>
      <div className="api-key-field-row">
        <input
          id="api-key-input"
          className="api-key-field-input"
          type={isVisible ? "text" : "password"}
          value={props.apiKey}
          placeholder="sk-ant-..."
          autoComplete="off"
          spellCheck={false}
          onChange={handleChange}
        />
        <button className="api-key-field-toggle" type="button" onClick={toggleVisibility}>
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}
