import type { LessonScript } from "./lessonScript";
import type { ProblemSnapshot } from "./problem";

export interface ExplainCodeMessage {
  type: "explain-code";
  problem: ProblemSnapshot;
}

export interface ExplainCodeResponse {
  ok: boolean;
  script: LessonScript | null;
  error: string;
}
