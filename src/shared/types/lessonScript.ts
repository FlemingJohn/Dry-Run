export type TemplateKind =
  | "array"
  | "hashTable"
  | "traceTable"
  | "recursionTree"
  | "stack"
  | "freeform";

export interface BoardItem {
  id: string;
  kind: TemplateKind;
  label: string;
  size: number;
  columns: string[];
}

export type BoardActionType =
  | "writeCell"
  | "movePointer"
  | "putEntry"
  | "markEntry"
  | "addTraceRow"
  | "addTreeNode"
  | "pushItem"
  | "popItem"
  | "addBox"
  | "addArrow";

export interface BoardAction {
  type: BoardActionType;
  target: string;
  index: number;
  key: string;
  value: string;
  values: string[];
  parent: string;
}

export interface LessonStep {
  narration: string;
  actions: BoardAction[];
}

export interface LessonScript {
  title: string;
  intro: string;
  keyPoints: string[];
  boardItems: BoardItem[];
  steps: LessonStep[];
}
