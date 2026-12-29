export interface LeetCodeTabBar {
  tabBar: HTMLElement;
  lastTab: HTMLElement;
  panelArea: HTMLElement;
}

const longestTabBarText = 200;

function findLabelWithExactText(text: string): HTMLElement | null {
  const candidates = document.querySelectorAll<HTMLElement>("div, span, button, a");
  for (const candidate of candidates) {
    if (candidate.children.length === 0 && candidate.textContent !== null && candidate.textContent.trim() === text) {
      return candidate;
    }
  }
  return null;
}

function looksLikeTabBar(element: HTMLElement): boolean {
  const text = element.textContent;
  if (text === null || text.length > longestTabBarText) {
    return false;
  }
  return text.includes("Description") && text.includes("Editorial") && text.includes("Solutions");
}

export function findLeetCodeTabBar(): LeetCodeTabBar | null {
  const submissionsLabel = findLabelWithExactText("Submissions");
  if (submissionsLabel === null) {
    return null;
  }

  let lastTab: HTMLElement = submissionsLabel;
  let parent = submissionsLabel.parentElement;
  while (parent !== null && !looksLikeTabBar(parent)) {
    lastTab = parent;
    parent = parent.parentElement;
  }

  if (parent === null || parent.parentElement === null) {
    return null;
  }

  return { tabBar: parent, lastTab: lastTab, panelArea: parent.parentElement };
}
