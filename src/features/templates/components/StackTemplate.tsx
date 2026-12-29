import type { ReactNode } from "react";
import type { StackTemplateProps } from "../interfaces/StackTemplateProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";
import { SketchBox } from "../../handwriting/components/SketchBox";

export function StackTemplate(props: StackTemplateProps) {
  const items = props.state.stackItems;
  const plates: ReactNode[] = [];

  for (let position = items.length - 1; position >= 0; position--) {
    const isTop = position === items.length - 1;
    plates.push(
      <div className="stack-plate" key={position}>
        <SketchBox tone={isTop ? "current" : "plain"}>
          <HandwrittenText text={items[position]} />
        </SketchBox>
        {isTop ? <HandwrittenText className="stack-top-label" text="← top" /> : null}
      </div>,
    );
  }

  return (
    <section className="stack-template">
      <HandwrittenText className="template-label" text={props.state.item.label} />
      <div className="stack-column">{plates}</div>
      <div className="stack-base" />
    </section>
  );
}
