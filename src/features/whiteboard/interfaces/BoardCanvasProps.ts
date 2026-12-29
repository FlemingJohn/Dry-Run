import type { BoardState } from "../../../shared/types/boardState";

export interface BoardCanvasProps {
  board: BoardState;
  drawnItemIds: Set<string>;
}
