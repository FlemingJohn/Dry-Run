import type { BoardItem } from "./lessonScript";

export interface TreeNode {
  id: string;
  text: string;
  parent: string;
}

export interface FreeformArrow {
  from: string;
  to: string;
}

export interface BoardItemState {
  item: BoardItem;
  cells: string[];
  pointers: Map<string, number>;
  entries: Map<string, string>;
  markedKey: string;
  traceRows: string[][];
  treeNodes: TreeNode[];
  stackItems: string[];
  boxes: Map<string, string>;
  arrows: FreeformArrow[];
}

export type BoardState = Map<string, BoardItemState>;
