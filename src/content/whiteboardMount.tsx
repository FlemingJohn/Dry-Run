import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import type { LeetCodeTabBar } from "../sites/leetcode/tabBarFinder";
import { WhiteboardApp } from "../features/whiteboard/components/WhiteboardApp";
import { readProblemSlug, readProblemSnapshot } from "../sites/leetcode/problemReader";
import { createShadowStyleElement } from "./shadowStyles";

const hostId = "dryrun-whiteboard-host";
const hiddenClass = "dryrun-hidden";
const darkClass = "dryrun-dark";

interface WhiteboardMount {
  host: HTMLElement;
  root: Root;
  problemSlug: string;
}

let currentMount: WhiteboardMount | null = null;

function createMount(panelArea: HTMLElement): WhiteboardMount {
  const host = document.createElement("div");
  host.id = hostId;
  panelArea.appendChild(host);
  const shadowRoot = host.attachShadow({ mode: "open" });
  shadowRoot.appendChild(createShadowStyleElement());
  const mountPoint = document.createElement("div");
  shadowRoot.appendChild(mountPoint);
  const root = createRoot(mountPoint);
  const problemSlug = readProblemSlug();
  root.render(<WhiteboardApp problemSlug={problemSlug} readProblem={readProblemSnapshot} />);
  return { host: host, root: root, problemSlug: problemSlug };
}

function isMountUsable(mount: WhiteboardMount | null): boolean {
  if (mount === null) {
    return false;
  }
  return mount.host.isConnected && mount.problemSlug === readProblemSlug();
}

function setSiblingsHidden(panelArea: HTMLElement, tabBar: HTMLElement, hidden: boolean) {
  for (const child of panelArea.children) {
    if (child === tabBar || child.id === hostId) {
      continue;
    }
    child.classList.toggle(hiddenClass, hidden);
  }
}

function matchLeetCodeTheme(host: HTMLElement) {
  const pageIsDark = document.documentElement.classList.contains("dark");
  host.classList.toggle(darkClass, pageIsDark);
}

export function openWhiteboardPanel(tabBar: LeetCodeTabBar) {
  if (!isMountUsable(currentMount)) {
    if (currentMount !== null) {
      currentMount.root.unmount();
      currentMount.host.remove();
    }
    currentMount = createMount(tabBar.panelArea);
  }
  if (currentMount === null) {
    return;
  }
  setSiblingsHidden(tabBar.panelArea, tabBar.tabBar, true);
  matchLeetCodeTheme(currentMount.host);
  currentMount.host.classList.remove(hiddenClass);
}

export function closeWhiteboardPanel(tabBar: LeetCodeTabBar) {
  setSiblingsHidden(tabBar.panelArea, tabBar.tabBar, false);
  if (currentMount !== null) {
    currentMount.host.classList.add(hiddenClass);
  }
}
