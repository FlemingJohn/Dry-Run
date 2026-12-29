import type { HandwrittenTextProps } from "../interfaces/HandwrittenTextProps";
import { useWrittenLetters } from "../hooks/useWrittenLetters";

export function HandwrittenText(props: HandwrittenTextProps) {
  const writtenText = useWrittenLetters(props.text);
  const className = props.className === undefined ? "handwritten-text" : "handwritten-text " + props.className;

  return <span className={className}>{writtenText}</span>;
}
