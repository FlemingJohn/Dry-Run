import type { ChangeEvent } from "react";
import type { WhiteboardSwitchProps } from "../interfaces/WhiteboardSwitchProps";

export function WhiteboardSwitch(props: WhiteboardSwitchProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    props.onChange(event.target.checked);
  }

  return (
    <label className="whiteboard-switch">
      <span className="whiteboard-switch-text">
        <span className="whiteboard-switch-title">Whiteboard tab</span>
        <span className="whiteboard-switch-hint">Show the Whiteboard tab on problem pages</span>
      </span>
      <input className="whiteboard-switch-input" type="checkbox" checked={props.enabled} onChange={handleChange} />
    </label>
  );
}
