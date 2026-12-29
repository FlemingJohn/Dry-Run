import type { ReactNode } from "react";
import type { KeyPointsProps } from "../interfaces/KeyPointsProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";

export function KeyPoints(props: KeyPointsProps) {
  if (props.visibleCount === 0) {
    return null;
  }

  const items: ReactNode[] = [];
  for (let pointIndex = 0; pointIndex < props.visibleCount; pointIndex++) {
    items.push(
      <li className="key-points-item" key={pointIndex}>
        <HandwrittenText text={props.points[pointIndex]} />
      </li>,
    );
  }

  return (
    <section className="key-points">
      <HandwrittenText className="key-points-heading" text="Key points" />
      <ul className="key-points-list">{items}</ul>
    </section>
  );
}
