import type { BoardAction, LessonScript } from "../../shared/types/lessonScript";

export type BeatKind = "intro" | "keyPoint" | "drawTemplate" | "narration" | "action";

export interface LessonBeat {
  kind: BeatKind;
  keyPointIndex: number;
  itemId: string;
  stepIndex: number;
  actionIndex: number;
}

export interface LessonView {
  title: string;
  intro: string;
  keyPoints: string[];
  visibleKeyPointCount: number;
  drawnItemIds: Set<string>;
  narration: string;
  stepNumber: number;
  stepCount: number;
  appliedActions: BoardAction[];
}

const millisecondsPerLetter = 38;
const pauseAfterWriting = 900;
const templateDrawTime = 1300;
const actionTime = 1100;

function createBeat(kind: BeatKind): LessonBeat {
  return { kind: kind, keyPointIndex: -1, itemId: "", stepIndex: -1, actionIndex: -1 };
}

export function buildLessonBeats(script: LessonScript): LessonBeat[] {
  const beats: LessonBeat[] = [];
  beats.push(createBeat("intro"));

  for (let keyPointIndex = 0; keyPointIndex < script.keyPoints.length; keyPointIndex++) {
    const beat = createBeat("keyPoint");
    beat.keyPointIndex = keyPointIndex;
    beats.push(beat);
  }

  for (const item of script.boardItems) {
    const beat = createBeat("drawTemplate");
    beat.itemId = item.id;
    beats.push(beat);
  }

  for (let stepIndex = 0; stepIndex < script.steps.length; stepIndex++) {
    const narrationBeat = createBeat("narration");
    narrationBeat.stepIndex = stepIndex;
    beats.push(narrationBeat);

    const actions = script.steps[stepIndex].actions;
    for (let actionIndex = 0; actionIndex < actions.length; actionIndex++) {
      const actionBeat = createBeat("action");
      actionBeat.stepIndex = stepIndex;
      actionBeat.actionIndex = actionIndex;
      beats.push(actionBeat);
    }
  }

  return beats;
}

function writingTime(text: string): number {
  return text.length * millisecondsPerLetter + pauseAfterWriting;
}

export function measureBeatTime(beat: LessonBeat, script: LessonScript): number {
  if (beat.kind === "intro") {
    return writingTime(script.title + script.intro);
  }
  if (beat.kind === "keyPoint") {
    return writingTime(script.keyPoints[beat.keyPointIndex]);
  }
  if (beat.kind === "drawTemplate") {
    return templateDrawTime;
  }
  if (beat.kind === "narration") {
    return writingTime(script.steps[beat.stepIndex].narration);
  }
  return actionTime;
}

export function buildLessonView(script: LessonScript, beats: LessonBeat[], beatIndex: number): LessonView {
  const view: LessonView = {
    title: script.title,
    intro: script.intro,
    keyPoints: script.keyPoints,
    visibleKeyPointCount: 0,
    drawnItemIds: new Set<string>(),
    narration: "",
    stepNumber: 0,
    stepCount: script.steps.length,
    appliedActions: [],
  };

  for (let index = 0; index <= beatIndex && index < beats.length; index++) {
    const beat = beats[index];
    if (beat.kind === "keyPoint") {
      view.visibleKeyPointCount = beat.keyPointIndex + 1;
    } else if (beat.kind === "drawTemplate") {
      view.drawnItemIds.add(beat.itemId);
    } else if (beat.kind === "narration") {
      view.narration = script.steps[beat.stepIndex].narration;
      view.stepNumber = beat.stepIndex + 1;
    } else if (beat.kind === "action") {
      view.appliedActions.push(script.steps[beat.stepIndex].actions[beat.actionIndex]);
    }
  }

  return view;
}
