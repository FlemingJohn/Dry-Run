import type { ProblemSnapshot } from "../../shared/types/problem";

export function isProblemPage(): boolean {
  return window.location.pathname.startsWith("/problems/");
}

export function readProblemSlug(): string {
  const pathParts = window.location.pathname.split("/");
  if (pathParts.length < 3) {
    return "";
  }
  return pathParts[2];
}

function readProblemTitle(): string {
  const titleParts = document.title.split(" - ");
  return titleParts[0].trim();
}

function readProblemDescription(): string {
  const description = document.querySelector<HTMLElement>("[data-track-load='description_content']");
  if (description === null) {
    return "";
  }
  return description.innerText.trim();
}

function replaceNonBreakingSpaces(text: string): string {
  return text.split("\u00a0").join(" ");
}

function readEditorCode(): string {
  const lines = document.querySelectorAll<HTMLElement>(".monaco-editor .view-lines .view-line");
  const sortedLines = Array.from(lines);
  sortedLines.sort(compareLinePositions);
  const codeLines: string[] = [];
  for (const line of sortedLines) {
    codeLines.push(replaceNonBreakingSpaces(line.textContent === null ? "" : line.textContent));
  }
  return codeLines.join("\n").trim();
}

function compareLinePositions(first: HTMLElement, second: HTMLElement): number {
  return first.getBoundingClientRect().top - second.getBoundingClientRect().top;
}

export function readProblemSnapshot(): ProblemSnapshot {
  return {
    slug: readProblemSlug(),
    title: readProblemTitle(),
    description: readProblemDescription(),
    code: readEditorCode(),
  };
}
