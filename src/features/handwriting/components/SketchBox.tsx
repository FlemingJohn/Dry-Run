import { useRef, useState } from "react";
import type { SketchBoxProps } from "../interfaces/SketchBoxProps";
import { useElementSize } from "../../../shared/hooks/useElementSize";
import { useRoughOutline } from "../hooks/useRoughOutline";

function pickSeed(): number {
  return Math.floor(Math.random() * 1000) + 1;
}

export function SketchBox(props: SketchBoxProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<SVGSVGElement>(null);
  const [seed] = useState(pickSeed);
  const size = useElementSize(boxRef);
  useRoughOutline(outlineRef, { width: size.width, height: size.height, seed: seed });

  const tone = props.tone === undefined ? "plain" : props.tone;
  let className = "sketch-box sketch-box-" + tone;
  if (props.className !== undefined) {
    className = className + " " + props.className;
  }

  return (
    <div className={className} ref={boxRef}>
      <svg className="sketch-outline" width={size.width} height={size.height} ref={outlineRef} />
      <div className="sketch-content">{props.children}</div>
    </div>
  );
}
