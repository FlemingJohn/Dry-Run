import { readSettings } from "../services/storage/settingsStorage";
import { findLeetCodeTabBar } from "../sites/leetcode/tabBarFinder";
import type { LeetCodeTabBar } from "../sites/leetcode/tabBarFinder";
import { isProblemPage } from "../sites/leetcode/problemReader";
import { insertWhiteboardTab, isWhiteboardTabPlaced } from "./whiteboardTabButton";
import { closeWhiteboardPanel, openWhiteboardPanel } from "./whiteboardMount";
import { watchForRerenders } from "./rerenderWatcher";
import { addPageStyles } from "./pageStyles";
import { loadHandwritingFont } from "./fontLoader";

function placeWhiteboardTab() {
  if (!isProblemPage() || isWhiteboardTabPlaced()) {
    return;
  }
  const tabBar = findLeetCodeTabBar();
  if (tabBar === null) {
    return;
  }
  insertWhiteboardTab(tabBar, createOpenHandler(tabBar), createCloseHandler(tabBar));
}

function createOpenHandler(tabBar: LeetCodeTabBar) {
  function openWhiteboard() {
    openWhiteboardPanel(tabBar);
  }
  return openWhiteboard;
}

function createCloseHandler(tabBar: LeetCodeTabBar) {
  function closeWhiteboard() {
    closeWhiteboardPanel(tabBar);
  }
  return closeWhiteboard;
}

async function startDryRun() {
  const settings = await readSettings();
  if (!settings.whiteboardEnabled || settings.site !== "leetcode") {
    return;
  }
  addPageStyles();
  loadHandwritingFont();
  placeWhiteboardTab();
  watchForRerenders(placeWhiteboardTab);
}

startDryRun();
