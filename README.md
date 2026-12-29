<p align="center">
  <img src="docs/banner.png" alt="DryRun: your code, explained on a whiteboard" width="100%">
</p>

<p align="center">
  <b>Chrome extension · LeetCode first · English and Tamil</b><br>
  A Whiteboard tab inside LeetCode that explains your own solution the way a good tutor does: a short intro, the key points, then a hand-drawn dry run, one step at a time.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-191919">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-191919">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-191919">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest_V3-191919">
  <img alt="Rough.js" src="https://img.shields.io/badge/Rough.js-4.6-191919">
  <img alt="Claude" src="https://img.shields.io/badge/Claude-API-191919">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-191919">
</p>

---

## Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Tech stack](#tech-stack)
5. [Local setup](#local-setup)
6. [License](#license)

## Overview

When a LeetCode solution doesn't click, people open a YouTube video where someone draws the array, fills in the hash map and walks through the loop by hand. That works, but it is someone else's code, on another page, at someone else's pace.

DryRun brings that whiteboard into LeetCode itself, for **your own code**. It adds a **Whiteboard** tab next to Description, Editorial, Solutions and Submissions. Press **Explain my code**, and the board starts empty, draws the data structures your code uses, and fills them in step by step while it explains what each line does.

## Features

- **A tab inside LeetCode:** the Whiteboard tab sits in LeetCode's own tab bar, not a side panel or a new window.
- **Your code, not a stock answer:** the dry run follows the code in your editor, bugs included, and points out where it goes wrong.
- **Explained like a tutor:** a short intro, the key points to notice, then the dry run, with a sticky note for each step.
- **Feels like a real whiteboard:** templates are drawn empty with a pen stroke, and values are written in by hand as the explanation reaches them.
- **Templates for common patterns:** array with pointers, hash table with Key and Value columns, trace table, recursion tree and stack, plus a free-form sketch when none fits.
- **Your language:** explanations in English or Tamil.
- **Your own key:** pick a Claude model and paste your Anthropic API key in the popup. The key stays in your browser.
- **Replay any time:** each lesson is saved per problem, so you can watch it again later.

## Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="DryRun architecture: the popup saves settings to chrome.storage.local; on the LeetCode page the content script finds the tab bar, adds the Whiteboard tab and reads the problem and code; the background service worker sends them to the Claude API and checks the lesson script; the whiteboard plays it back through the board builder, templates and handwriting" width="100%">
</p>

1. **Popup:** you turn the whiteboard on, pick the site, model and language, and paste your API key. Everything is saved in `chrome.storage.local`.
2. **Content script:** on a LeetCode problem page, it finds the tab bar by its tab names, adds the Whiteboard tab, and adds it back whenever LeetCode redraws the page.
3. **Whiteboard tab:** a React app in a shadow DOM, so LeetCode's styles and DryRun's styles never mix. Explain my code reads the problem and your editor code and sends them to the service worker.
4. **Service worker:** reads your settings and key, builds the lesson script prompt, calls Claude with a JSON schema, and checks the answer before sending it back. The page never sees your key.
5. **Lesson player:** plays the script beat by beat: intro, key points, empty templates, then each step's narration and board actions. The board builder applies each action, and the handwriting layer draws it.

## Tech stack

| Tool | What it does in DryRun |
|---|---|
| React 19 + TypeScript | Popup and whiteboard UI |
| Vite 8 + CRXJS | Builds the Manifest V3 extension, with hot reload in development |
| Rough.js | Hand-drawn outlines for template cells and boxes |
| Caveat (Fontsource) | Handwriting font, written letter by letter |
| Anthropic TypeScript SDK | Calls Claude from the service worker with structured JSON output |
| chrome.storage.local | Settings, API key and saved lessons, kept in your browser |

## Local setup

You need Node.js 22 or newer, Google Chrome, and an Anthropic API key.

1. Clone the repository:

   ```bash
   git clone https://github.com/FlemingJohn/Dry-Run.git
   cd Dry-Run
   ```

2. Install the packages:

   ```bash
   npm install
   ```

3. Build the extension:

   ```bash
   npm run build
   ```

4. Open `chrome://extensions` in Chrome.
5. Turn on **Developer mode** in the top right corner.
6. Click **Load unpacked** and choose the `dist` folder inside the project.
7. Click the DryRun icon in the toolbar, paste your Anthropic API key, then pick a model and a language.
8. Open any LeetCode problem, write your solution in the editor, and reload the page.
9. Open the **Whiteboard** tab and click **Explain my code**.

To work on the code with hot reload, run `npm run dev` instead of step 3 and load the same `dist` folder.

## License

[MIT](LICENSE) © 2026 Fleming John
