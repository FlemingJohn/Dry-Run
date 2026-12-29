import type { StepNarrationProps } from "../interfaces/StepNarrationProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";

export function StepNarration(props: StepNarrationProps) {
  if (props.stepNumber === 0) {
    return null;
  }

  return (
    <aside className="step-narration">
      <span className="step-narration-count">
        Step {props.stepNumber} of {props.stepCount}
      </span>
      <HandwrittenText className="step-narration-text" text={props.narration} />
    </aside>
  );
}
