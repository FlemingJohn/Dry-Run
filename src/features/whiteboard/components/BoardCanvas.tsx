import type { ReactNode } from "react";
import type { BoardItemState } from "../../../shared/types/boardState";
import type { BoardCanvasProps } from "../interfaces/BoardCanvasProps";
import { ArrayTemplate } from "../../templates/components/ArrayTemplate";
import { HashTableTemplate } from "../../templates/components/HashTableTemplate";
import { TraceTableTemplate } from "../../templates/components/TraceTableTemplate";
import { RecursionTreeTemplate } from "../../templates/components/RecursionTreeTemplate";
import { StackTemplate } from "../../templates/components/StackTemplate";
import { FreeformSketch } from "../../freeform/components/FreeformSketch";

function drawTemplate(state: BoardItemState): ReactNode {
  const kind = state.item.kind;
  if (kind === "array") {
    return <ArrayTemplate state={state} />;
  }
  if (kind === "hashTable") {
    return <HashTableTemplate state={state} />;
  }
  if (kind === "traceTable") {
    return <TraceTableTemplate state={state} />;
  }
  if (kind === "recursionTree") {
    return <RecursionTreeTemplate state={state} />;
  }
  if (kind === "stack") {
    return <StackTemplate state={state} />;
  }
  return <FreeformSketch state={state} />;
}

export function BoardCanvas(props: BoardCanvasProps) {
  const drawings: ReactNode[] = [];
  for (const [itemId, state] of props.board) {
    if (props.drawnItemIds.has(itemId)) {
      drawings.push(
        <div className="board-canvas-item" key={itemId}>
          {drawTemplate(state)}
        </div>,
      );
    }
  }

  if (drawings.length === 0) {
    return null;
  }

  return <div className="board-canvas">{drawings}</div>;
}
