import type { ReactNode } from "react";
import type { ArrayTemplateProps } from "../interfaces/ArrayTemplateProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";
import { SketchBox } from "../../handwriting/components/SketchBox";

function findPointerNames(pointers: Map<string, number>, cellIndex: number): string {
  const names: string[] = [];
  for (const [name, index] of pointers) {
    if (index === cellIndex) {
      names.push(name);
    }
  }
  return names.join(", ");
}

export function ArrayTemplate(props: ArrayTemplateProps) {
  const cellColumns: ReactNode[] = [];

  for (let cellIndex = 0; cellIndex < props.state.cells.length; cellIndex++) {
    const pointerNames = findPointerNames(props.state.pointers, cellIndex);
    const tone = pointerNames === "" ? "plain" : "current";
    cellColumns.push(
      <div className="array-cell-column" key={cellIndex}>
        <div className="array-pointer">
          {pointerNames === "" ? null : <HandwrittenText text={pointerNames + " ↓"} />}
        </div>
        <SketchBox tone={tone}>
          <HandwrittenText text={props.state.cells[cellIndex]} />
        </SketchBox>
        <span className="array-index">{cellIndex}</span>
      </div>,
    );
  }

  return (
    <section className="array-template">
      <HandwrittenText className="template-label" text={props.state.item.label} />
      <div className="array-cells">{cellColumns}</div>
    </section>
  );
}
