import type { ExplainCodeMessage, ExplainCodeResponse } from "../shared/types/messages";
import type { ProblemSnapshot } from "../shared/types/problem";
import { readSettings } from "../services/storage/settingsStorage";
import { generateLesson } from "../services/ai/lessonGenerator";
import { addFullCode } from "./fullCodeReader";

function describeError(error: unknown): string {
  if (error instanceof Error && error.message !== "") {
    return error.message;
  }
  return "Something went wrong while asking the model. Try again.";
}

async function explainCode(problem: ProblemSnapshot, tabId: number | undefined): Promise<ExplainCodeResponse> {
  const settings = await readSettings();
  if (settings.apiKey === "") {
    return { ok: false, script: null, error: "Add your Anthropic API key in the DryRun popup first." };
  }
  try {
    const problemWithFullCode = await addFullCode(problem, tabId);
    const script = await generateLesson(problemWithFullCode, settings);
    return { ok: true, script: script, error: "" };
  } catch (error) {
    return { ok: false, script: null, error: describeError(error) };
  }
}

function handleMessage(
  message: ExplainCodeMessage,
  sender: chrome.runtime.MessageSender,
  sendResponse: (response: ExplainCodeResponse) => void,
): boolean {
  if (message.type !== "explain-code") {
    return false;
  }
  const tabId = sender.tab === undefined ? undefined : sender.tab.id;
  explainCode(message.problem, tabId).then(sendResponse);
  return true;
}

chrome.runtime.onMessage.addListener(handleMessage);
