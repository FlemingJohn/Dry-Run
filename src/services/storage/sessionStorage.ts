import type { LessonScript } from "../../shared/types/lessonScript";

function createLessonKey(problemSlug: string): string {
  return "lesson:" + problemSlug;
}

export async function saveLesson(problemSlug: string, script: LessonScript): Promise<void> {
  await chrome.storage.local.set({ [createLessonKey(problemSlug)]: script });
}

export async function readLesson(problemSlug: string): Promise<LessonScript | null> {
  const lessonKey = createLessonKey(problemSlug);
  const stored = await chrome.storage.local.get(lessonKey);
  const savedLesson = stored[lessonKey];
  if (savedLesson === undefined) {
    return null;
  }
  return savedLesson as LessonScript;
}
