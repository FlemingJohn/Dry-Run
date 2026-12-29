import type { ReactNode } from "react";
import type { FreeformSketchProps } from "../interfaces/FreeformSketchProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";
import { SketchBox } from "../../handwriting/components/SketchBox";

function readBoxText(boxes: Map<string, string>, boxId: string): string {
  const text = boxes.get(boxId);
  if (text === undefined) {
    return boxId;
  }
  return text;
}

export function FreeformSketch(props: FreeformSketchProps) {
  const boxes: ReactNode[] = [];
  for (const [boxId, text] of props.state.boxes) {
    boxes.push(
      <SketchBox key={boxId}>
        <HandwrittenText text={text} />
      </SketchBox>,
    );
  }

  const arrows: ReactNode[] = [];
  for (let arrowIndex = 0; arrowIndex < props.state.arrows.length; arrowIndex++) {
    const arrow = props.state.arrows[arrowIndex];
    const arrowText = readBoxText(props.state.boxes, arrow.from) + "  →  " + readBoxText(props.state.boxes, arrow.to);
    arrows.push(<HandwrittenText key={arrowIndex} className="freeform-arrow" text={arrowText} />);
  }

  return (
    <section className="freeform-sketch">
      <HandwrittenText className="template-label" text={props.state.item.label} />
      <div className="freeform-boxes">{boxes}</div>
      <div className="freeform-arrows">{arrows}</div>
    </section>
  );
}
