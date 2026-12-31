import type { BoardItemState, BoardState } from "../../shared/types/boardState";
import type { BoardAction, BoardItem } from "../../shared/types/lessonScript";

function createEmptyItemState(item: BoardItem): BoardItemState {
  const cells: string[] = [];
  for (let index = 0; index < item.size; index++) {
    cells.push("");
  }
  return {
    item: item,
    cells: cells,
    pointers: new Map<string, number>(),
    entries: new Map<string, string>(),
    markedKey: "",
    traceRows: [],
    treeNodes: [],
    stackItems: [],
    boxes: new Map<string, string>(),
    arrows: [],
  };
}

export function createEmptyBoard(items: BoardItem[]): BoardState {
  const board: BoardState = new Map<string, BoardItemState>();
  for (const item of items) {
    board.set(item.id, createEmptyItemState(item));
  }
  return board;
}

function writeCell(state: BoardItemState, action: BoardAction) {
  if (action.index < 0 || action.index >= state.cells.length) {
    return;
  }
  state.cells[action.index] = action.value;
}

function movePointer(state: BoardItemState, action: BoardAction) {
  if (action.index < 0) {
    state.pointers.delete(action.key);
    return;
  }
  state.pointers.set(action.key, action.index);
}

function putEntry(state: BoardItemState, action: BoardAction) {
  state.entries.set(action.key, action.value);
  state.markedKey = action.key;
}

function markEntry(state: BoardItemState, action: BoardAction) {
  state.markedKey = action.key;
}

function addTraceRow(state: BoardItemState, action: BoardAction) {
  state.traceRows.push(action.values);
}

function hasTreeNode(state: BoardItemState, nodeId: string): boolean {
  for (const node of state.treeNodes) {
    if (node.id === nodeId) {
      return true;
    }
  }
  return false;
}

function addTreeNode(state: BoardItemState, action: BoardAction) {
  if (action.key === "" || hasTreeNode(state, action.key)) {
    return;
  }
  state.treeNodes.push({ id: action.key, text: action.value, parent: action.parent });
}

function pushItem(state: BoardItemState, action: BoardAction) {
  state.stackItems.push(action.value);
}

function popItem(state: BoardItemState) {
  state.stackItems.pop();
}

function addBox(state: BoardItemState, action: BoardAction) {
  state.boxes.set(action.key, action.value);
}

function addArrow(state: BoardItemState, action: BoardAction) {
  state.arrows.push({ from: action.key, to: action.value });
}

export function applyAction(board: BoardState, action: BoardAction) {
  const state = board.get(action.target);
  if (state === undefined) {
    return;
  }
  if (action.type === "writeCell") {
    writeCell(state, action);
  } else if (action.type === "movePointer") {
    movePointer(state, action);
  } else if (action.type === "putEntry") {
    putEntry(state, action);
  } else if (action.type === "markEntry") {
    markEntry(state, action);
  } else if (action.type === "addTraceRow") {
    addTraceRow(state, action);
  } else if (action.type === "addTreeNode") {
    addTreeNode(state, action);
  } else if (action.type === "pushItem") {
    pushItem(state, action);
  } else if (action.type === "popItem") {
    popItem(state);
  } else if (action.type === "addBox") {
    addBox(state, action);
  } else if (action.type === "addArrow") {
    addArrow(state, action);
  }
}

export function buildBoard(items: BoardItem[], actions: BoardAction[]): BoardState {
  const board = createEmptyBoard(items);
  for (const action of actions) {
    applyAction(board, action);
  }
  return board;
}
