import type { LessonScript } from "../../../shared/types/lessonScript";

export type SessionStatus = "idle" | "reading" | "thinking" | "ready" | "failed";

export interface WhiteboardSession {
  status: SessionStatus;
  message: string;
  script: LessonScript | null;
  explain: () => void;
}
