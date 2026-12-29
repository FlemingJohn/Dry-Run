import type { WhiteboardAppProps } from "../interfaces/WhiteboardAppProps";
import { useWhiteboardSession } from "../hooks/useWhiteboardSession";
import { useLessonPlayer } from "../../lesson/hooks/useLessonPlayer";
import { LessonIntro } from "../../lesson/components/LessonIntro";
import { KeyPoints } from "../../lesson/components/KeyPoints";
import { StepNarration } from "../../lesson/components/StepNarration";
import { BoardCanvas } from "./BoardCanvas";
import { buildBoard } from "../../../services/lesson/boardBuilder";

export function WhiteboardApp(props: WhiteboardAppProps) {
  const session = useWhiteboardSession(props.problemSlug, props.readProblem);
  const player = useLessonPlayer(session.script);
  const isBusy = session.status === "reading" || session.status === "thinking";

  function drawLesson() {
    if (player.view === null || session.script === null) {
      return (
        <p className="whiteboard-empty">
          Ask DryRun to explain your code. The board starts empty and fills in as it explains, one step at a time.
        </p>
      );
    }
    const board = buildBoard(session.script.boardItems, player.view.appliedActions);
    return (
      <>
        <LessonIntro title={player.view.title} intro={player.view.intro} />
        <KeyPoints points={player.view.keyPoints} visibleCount={player.view.visibleKeyPointCount} />
        <BoardCanvas board={board} drawnItemIds={player.view.drawnItemIds} />
        <StepNarration
          narration={player.view.narration}
          stepNumber={player.view.stepNumber}
          stepCount={player.view.stepCount}
        />
      </>
    );
  }

  return (
    <div className="whiteboard-app">
      <header className="whiteboard-toolbar">
        <span className="whiteboard-title">DryRun whiteboard</span>
        <span className="whiteboard-status">{session.message}</span>
        <button className="whiteboard-button" type="button" disabled={!player.isFinished || session.script === null} onClick={player.replay}>
          Replay
        </button>
        <button className="whiteboard-button whiteboard-button-primary" type="button" disabled={isBusy} onClick={session.explain}>
          {isBusy ? "Thinking…" : "Explain my code"}
        </button>
      </header>
      <div className="whiteboard-board">{drawLesson()}</div>
    </div>
  );
}
