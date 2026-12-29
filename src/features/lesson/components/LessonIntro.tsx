import type { LessonIntroProps } from "../interfaces/LessonIntroProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";

export function LessonIntro(props: LessonIntroProps) {
  return (
    <section className="lesson-intro">
      <HandwrittenText className="lesson-intro-title" text={props.title} />
      <HandwrittenText className="lesson-intro-text" text={props.intro} />
    </section>
  );
}
