import type { LessonView } from "../../../services/lesson/lessonBeats";

export interface LessonPlayer {
  view: LessonView | null;
  isFinished: boolean;
  replay: () => void;
}
