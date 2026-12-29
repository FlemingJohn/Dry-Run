import type { LeetCodeTabBar } from "../sites/leetcode/tabBarFinder";

const whiteboardTabId = "dryrun-whiteboard-tab";
const svgNamespace = "http://www.w3.org/2000/svg";
const openTabClass = "dryrun-tab-open";

function createSvgElement(name: string, attributes: Record<string, string>): SVGElement {
  const element = document.createElementNS(svgNamespace, name);
  for (const attributeName of Object.keys(attributes)) {
    element.setAttribute(attributeName, attributes[attributeName]);
  }
  return element;
}

function createWhiteboardIcon(): SVGElement {
  const icon = createSvgElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#ffa116",
    "stroke-width": "2",
    "stroke-linecap": "round",
  });
  icon.appendChild(createSvgElement("rect", { x: "3", y: "4", width: "18", height: "13", rx: "2" }));
  icon.appendChild(createSvgElement("path", { d: "M8 21l4-4 4 4M7 13l3-3 2 2 4-4" }));
  return icon;
}

export function isWhiteboardTabPlaced(): boolean {
  return document.getElementById(whiteboardTabId) !== null;
}

export function insertWhiteboardTab(tabBar: LeetCodeTabBar, onOpen: () => void, onClose: () => void) {
  const button = document.createElement("button");
  button.id = whiteboardTabId;
  button.type = "button";
  button.className = tabBar.lastTab.className;
  button.appendChild(createWhiteboardIcon());
  button.appendChild(document.createTextNode("Whiteboard"));
  button.addEventListener("click", handleWhiteboardClick);
  tabBar.lastTab.after(button);
  tabBar.tabBar.addEventListener("click", handleTabBarClick, true);

  function handleWhiteboardClick() {
    button.classList.add(openTabClass);
    onOpen();
  }

  function handleTabBarClick(event: MouseEvent) {
    if (event.target instanceof Node && button.contains(event.target)) {
      return;
    }
    button.classList.remove(openTabClass);
    onClose();
  }
}
