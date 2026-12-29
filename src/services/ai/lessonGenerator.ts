import type { LessonScript } from "../../shared/types/lessonScript";
import type { ProblemSnapshot } from "../../shared/types/problem";
import type { Settings } from "../../shared/types/settings";
import { buildLessonSystemPrompt, buildLessonUserMessage } from "../../prompts/lessonScriptPrompt";
import { askClaude } from "./claudeClient";
import { checkLessonScript } from "./lessonChecker";
import { createLessonSchema } from "./lessonSchema";

export async function generateLesson(problem: ProblemSnapshot, settings: Settings): Promise<LessonScript> {
  const responseText = await askClaude({
    apiKey: settings.apiKey,
    modelId: settings.model,
    systemPrompt: buildLessonSystemPrompt(settings.language),
    userMessage: buildLessonUserMessage(problem),
    outputSchema: createLessonSchema(),
  });
  const parsedLesson: unknown = JSON.parse(responseText);
  return checkLessonScript(parsedLesson);
}
