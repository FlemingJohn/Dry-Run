import type { ProblemSnapshot } from "../../../shared/types/problem";

export interface WhiteboardAppProps {
  problemSlug: string;
  readProblem: () => ProblemSnapshot;
}
