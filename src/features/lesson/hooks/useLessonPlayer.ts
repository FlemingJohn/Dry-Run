import { useEffect, useMemo, useState } from "react";
import type { LessonScript } from "../../../shared/types/lessonScript";
import type { LessonBeat } from "../../../services/lesson/lessonBeats";
import { buildLessonBeats, buildLessonView, measureBeatTime } from "../../../services/lesson/lessonBeats";
import type { LessonPlayer } from "../interfaces/LessonPlayer";

export function useLessonPlayer(script: LessonScript | null): LessonPlayer {
  const [beatIndex, setBeatIndex] = useState(0);
  const beats = useMemo(buildBeatsForScript, [script]);
  const lastBeatIndex = beats.length - 1;

  useEffect(startFromFirstBeat, [script]);
  useEffect(scheduleNextBeat, [script, beats, beatIndex, lastBeatIndex]);

  function buildBeatsForScript(): LessonBeat[] {
    if (script === null) {
      return [];
    }
    return buildLessonBeats(script);
  }

  function startFromFirstBeat() {
    setBeatIndex(0);
  }

  function scheduleNextBeat() {
    if (script === null || beatIndex >= lastBeatIndex) {
      return undefined;
    }
    const timer = window.setTimeout(moveToNextBeat, measureBeatTime(beats[beatIndex], script));

    function moveToNextBeat() {
      setBeatIndex(beatIndex + 1);
    }

    function cancelTimer() {
      window.clearTimeout(timer);
    }

    return cancelTimer;
  }

  function replay() {
    setBeatIndex(0);
  }

  let view = null;
  if (script !== null) {
    view = buildLessonView(script, beats, beatIndex);
  }

  return { view: view, isFinished: beatIndex >= lastBeatIndex, replay: replay };
}
