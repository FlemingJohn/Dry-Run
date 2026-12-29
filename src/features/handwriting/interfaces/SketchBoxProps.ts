import type { ReactNode } from "react";

export interface SketchBoxProps {
  children: ReactNode;
  tone?: "plain" | "current" | "compare" | "found" | "new";
  className?: string;
}
