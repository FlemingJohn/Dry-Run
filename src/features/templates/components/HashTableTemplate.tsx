import type { ReactNode } from "react";
import type { HashTableTemplateProps } from "../interfaces/HashTableTemplateProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";
import { SketchBox } from "../../handwriting/components/SketchBox";

export function HashTableTemplate(props: HashTableTemplateProps) {
  const rows: ReactNode[] = [];

  for (const [key, value] of props.state.entries) {
    const isMarked = key === props.state.markedKey;
    const rowClassName = isMarked ? "hash-table-row hash-table-row-marked" : "hash-table-row";
    rows.push(
      <div className={rowClassName} key={key}>
        <HandwrittenText text={key} />
        <HandwrittenText text={value} />
      </div>,
    );
  }

  return (
    <section className="hash-table-template">
      <HandwrittenText className="template-label" text={props.state.item.label} />
      <SketchBox tone="new" className="hash-table-frame">
        <div className="hash-table-grid">
          <div className="hash-table-row hash-table-heading">
            <span>Key</span>
            <span>Value</span>
          </div>
          {rows}
        </div>
      </SketchBox>
    </section>
  );
}
