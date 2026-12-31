import { useEffect, useState } from "react";
import type { LessonScript } from "../../../shared/types/lessonScript";
import type { ProblemSnapshot } from "../../../shared/types/problem";
import type { ExplainCodeMessage, ExplainCodeResponse } from "../../../shared/types/messages";
import { readLesson, saveLesson } from "../../../services/storage/sessionStorage";
import type { SessionStatus, WhiteboardSession } from "../interfaces/WhiteboardSession";

export function useWhiteboardSession(problemSlug: string, readProblem: () => ProblemSnapshot): WhiteboardSession {
  const [status, setStatus] = useState<SessionStatus>("idle");
  const [message, setMessage] = useState("");
  const [script, setScript] = useState<LessonScript | null>(null);

  useEffect(loadSavedLesson, [problemSlug]);

  function loadSavedLesson() {
    readLesson(problemSlug).then(showSavedLesson);
  }

  function showSavedLesson(savedLesson: LessonScript | null) {
    if (savedLesson === null) {
      return;
    }
    setScript(savedLesson);
    setStatus("ready");
    setMessage("Replaying your last explanation for this problem.");
  }

  function showFailure(failureMessage: string) {
    setStatus("failed");
    setMessage(failureMessage);
  }

  async function requestLesson(problem: ProblemSnapshot) {
    setStatus("thinking");
    setMessage("Reading your code and planning the board.");
    const request: ExplainCodeMessage = { type: "explain-code", problem: problem };
    const response: ExplainCodeResponse = await chrome.runtime.sendMessage(request);
    if (!response.ok || response.script === null) {
      showFailure(response.error);
      return;
    }
    await saveLesson(problem.slug, response.script);
    setScript(response.script);
    setStatus("ready");
    setMessage("");
  }

  function explain() {
    setStatus("reading");
    const problem = readProblem();
    if (problem.code === "") {
      showFailure("I couldn't read your code. Write it in the editor first.");
      return;
    }
    requestLesson(problem).catch(handleRequestError);
  }

  function handleRequestError() {
    showFailure("Something went wrong while asking the model. Try again.");
  }

  return { status: status, message: message, script: script, explain: explain };
}
