export function createLessonSchema(): Record<string, unknown> {
  const boardItemSchema = {
    type: "object",
    additionalProperties: false,
    required: ["id", "kind", "label", "size", "columns"],
    properties: {
      id: { type: "string" },
      kind: {
        type: "string",
        enum: ["array", "hashTable", "traceTable", "recursionTree", "stack", "freeform"],
      },
      label: { type: "string" },
      size: { type: "integer" },
      columns: { type: "array", items: { type: "string" } },
    },
  };

  const boardActionSchema = {
    type: "object",
    additionalProperties: false,
    required: ["type", "target", "index", "key", "value", "values", "parent"],
    properties: {
      type: {
        type: "string",
        enum: [
          "writeCell",
          "movePointer",
          "putEntry",
          "markEntry",
          "addTraceRow",
          "addTreeNode",
          "pushItem",
          "popItem",
          "addBox",
          "addArrow",
        ],
      },
      target: { type: "string" },
      index: { type: "integer" },
      key: { type: "string" },
      value: { type: "string" },
      values: { type: "array", items: { type: "string" } },
      parent: { type: "string" },
    },
  };

  const lessonStepSchema = {
    type: "object",
    additionalProperties: false,
    required: ["narration", "actions"],
    properties: {
      narration: { type: "string" },
      actions: { type: "array", items: boardActionSchema },
    },
  };

  return {
    type: "object",
    additionalProperties: false,
    required: ["title", "intro", "keyPoints", "boardItems", "steps"],
    properties: {
      title: { type: "string" },
      intro: { type: "string" },
      keyPoints: { type: "array", items: { type: "string" } },
      boardItems: { type: "array", items: boardItemSchema },
      steps: { type: "array", items: lessonStepSchema },
    },
  };
}
