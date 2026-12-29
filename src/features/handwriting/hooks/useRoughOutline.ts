import { useEffect } from "react";
import type { RefObject } from "react";
import rough from "roughjs";
import type { RoughOutlineOptions } from "../interfaces/RoughOutlineOptions";

function markPathsForPenAnimation(shape: SVGGElement) {
  const paths = shape.querySelectorAll("path");
  for (const path of paths) {
    path.setAttribute("pathLength", "1");
  }
}

export function useRoughOutline(svgRef: RefObject<SVGSVGElement | null>, options: RoughOutlineOptions) {
  useEffect(drawOutline, [svgRef, options.width, options.height, options.seed]);

  function drawOutline() {
    const svg = svgRef.current;
    if (svg === null || options.width < 8 || options.height < 8) {
      return;
    }
    svg.replaceChildren();
    const shape = rough.svg(svg).rectangle(2, 2, options.width - 4, options.height - 4, {
      stroke: "currentColor",
      strokeWidth: 2,
      roughness: 1.3,
      bowing: 1.2,
      seed: options.seed,
    });
    markPathsForPenAnimation(shape);
    svg.appendChild(shape);
  }
}
