import type { BoardAction, BoardItem, LessonScript, LessonStep } from "../../shared/types/lessonScript";

const largestBoardItemCount = 6;
const largestStepCount = 40;
const largestActionCount = 8;
const largestArraySize = 16;

function readString(value: unknown): string {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(value);
  }
  return "";
}

function readStringList(value: unknown): string[] {
  const list: string[] = [];
  if (!Array.isArray(value)) {
    return list;
  }
  for (const entry of value) {
    list.push(readString(entry));
  }
  return list;
}

function readWholeNumber(value: unknown): number {
  if (typeof value === "number" && Number.isInteger(value)) {
    return value;
  }
  return -1;
}

function checkBoardItem(value: unknown): BoardItem | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }
  const record = value as Record<string, unknown>;
  const id = readString(record.id);
  if (id === "") {
    return null;
  }
  const size = Math.min(Math.max(readWholeNumber(record.size), 0), largestArraySize);
  return {
    id: id,
    kind: record.kind as BoardItem["kind"],
    label: readString(record.label),
    size: size,
    columns: readStringList(record.columns),
  };
}

function checkBoardAction(value: unknown, knownTargets: Set<string>): BoardAction | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }
  const record = value as Record<string, unknown>;
  const target = readString(record.target);
  if (!knownTargets.has(target)) {
    return null;
  }
  return {
    type: record.type as BoardAction["type"],
    target: target,
    index: readWholeNumber(record.index),
    key: readString(record.key),
    value: readString(record.value),
    values: readStringList(record.values),
    parent: readString(record.parent),
  };
}

function checkLessonStep(value: unknown, knownTargets: Set<string>): LessonStep | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }
  const record = value as Record<string, unknown>;
  const actions: BoardAction[] = [];
  const rawActions = Array.isArray(record.actions) ? record.actions : [];
  for (const rawAction of rawActions.slice(0, largestActionCount)) {
    const action = checkBoardAction(rawAction, knownTargets);
    if (action !== null) {
      actions.push(action);
    }
  }
  return { narration: readString(record.narration), actions: actions };
}

export function checkLessonScript(value: unknown): LessonScript {
  if (typeof value !== "object" || value === null) {
    throw new Error("The explanation came back empty. Try again.");
  }
  const record = value as Record<string, unknown>;

  const boardItems: BoardItem[] = [];
  const knownTargets = new Set<string>();
  const rawItems = Array.isArray(record.boardItems) ? record.boardItems : [];
  for (const rawItem of rawItems.slice(0, largestBoardItemCount)) {
    const item = checkBoardItem(rawItem);
    if (item !== null && !knownTargets.has(item.id)) {
      boardItems.push(item);
      knownTargets.add(item.id);
    }
  }

  const steps: LessonStep[] = [];
  const rawSteps = Array.isArray(record.steps) ? record.steps : [];
  for (const rawStep of rawSteps.slice(0, largestStepCount)) {
    const step = checkLessonStep(rawStep, knownTargets);
    if (step !== null) {
      steps.push(step);
    }
  }

  if (steps.length === 0) {
    throw new Error("The explanation had no steps. Try again.");
  }

  return {
    title: readString(record.title),
    intro: readString(record.intro),
    keyPoints: readStringList(record.keyPoints),
    boardItems: boardItems,
    steps: steps,
  };
}
