import type { ProblemSnapshot } from "../shared/types/problem";
import { readMonacoEditorCode } from "../sites/leetcode/editorCodeReader";

async function readCodeFromTab(tabId: number): Promise<string> {
  const results = await chrome.scripting.executeScript({
    target: { tabId: tabId },
    world: "MAIN",
    func: readMonacoEditorCode,
  });
  if (results.length === 0 || typeof results[0].result !== "string") {
    return "";
  }
  return results[0].result;
}

export async function addFullCode(problem: ProblemSnapshot, tabId: number | undefined): Promise<ProblemSnapshot> {
  if (tabId === undefined) {
    return problem;
  }
  try {
    const fullCode = await readCodeFromTab(tabId);
    if (fullCode === "") {
      return problem;
    }
    return { ...problem, code: fullCode };
  } catch {
    return problem;
  }
}
