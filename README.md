<p align="center">
  <img src="docs/banner.png" alt="DryRun: your code, explained on a whiteboard" width="100%">
</p>

<p align="center">
  <b>Chrome extension · LeetCode first · English and Tamil</b><br>
  A Whiteboard tab inside LeetCode that explains your solution the way a good tutor does: a short intro, the key points, then a hand-drawn dry run, one step at a time.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-191919">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-191919">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-191919">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest_V3-191919">
  <img alt="Rough.js" src="https://img.shields.io/badge/Rough.js-4.6-191919">
  <img alt="Claude" src="https://img.shields.io/badge/Claude-Opus_5.6-191919">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-191919">
</p>

---

## Contents

[Problem](#problem) · [How it works](#how-it-works) · [Architecture](#architecture) · [Folder structure](#folder-structure) · [Tech stack](#tech-stack) · [Local setup](#local-setup) · [Privacy](#privacy) · [Roadmap](#roadmap) · [License](#license)

## Problem

When a LeetCode solution doesn't click, people open a YouTube video where someone draws the array, writes the hash map and walks through the loop by hand. That works, but it is someone else's code, on another page, at someone else's pace.

DryRun brings that whiteboard into LeetCode itself, for **your own code**:

- **No tab switching:** the Whiteboard tab sits in LeetCode's own tab bar, next to Description, Editorial, Solutions and Submissions.
- **Your code, not a stock answer:** the model reads the problem and the code in your editor, so the dry run follows what you wrote, bugs included.
- **It feels like a whiteboard:** the board starts empty. Templates are drawn with a pen stroke, then values are written in by hand as the explanation reaches them.
- **Your language:** explanations in English or Tamil.

## How it works

1. You write a solution in LeetCode and open the **Whiteboard** tab.
2. You press **Explain my code**. DryRun reads the problem title, the description and the code in the editor.
3. The background service worker sends them to Claude with your own API key and asks for a **lesson script**: a title, a short intro, key points, the empty templates to draw, and the dry-run steps with their board actions.
4. The whiteboard plays the script back with no buttons to press:
   - the intro and key points are written letter by letter,
   - each template (array, hash table, trace table, recursion tree, stack) is drawn empty with a Rough.js pen stroke,
   - each step writes its narration on a sticky note, then fills in values, moves pointers and marks lookups one action at a time.
5. The script is saved in the browser for that problem, so you can replay it later.

Templates are drawn only when the code needs them. A free-form box and arrow sketch is used only when no template fits.

## Architecture

```mermaid
flowchart LR
    subgraph LeetCode page
        TabBar[LeetCode tab bar] --> TabButton[Whiteboard tab button]
        Reader[Problem reader<br>title, description, editor code]
        Shadow[Shadow DOM mount]
    end

    subgraph Content script
        Finder[Tab bar finder] --> TabButton
        Watcher[Re-render watcher] --> Finder
        TabButton --> Shadow
        Shadow --> Whiteboard[WhiteboardApp]
        Whiteboard --> Session[useWhiteboardSession]
        Whiteboard --> Player[useLessonPlayer]
        Player --> Beats[Lesson beats]
        Player --> Board[Board builder]
        Board --> Templates[Templates<br>array, hash table, trace table,<br>recursion tree, stack, free-form]
        Templates --> Handwriting[Handwriting<br>Rough.js strokes, letter by letter]
        Session --> Reader
    end

    subgraph Service worker
        Messages[Message handler] --> Generator[Lesson generator]
        Generator --> Prompt[Lesson script prompt]
        Generator --> Client[Claude client<br>structured output]
        Generator --> Checker[Lesson checker]
    end

    subgraph Popup
        Settings[Whiteboard switch, site,<br>model, API key, language]
    end

    Session -- explain-code message --> Messages
    Client -- JSON lesson script --> Claude[(Claude API)]
    Settings --> Storage[(chrome.storage.local)]
    Messages --> Storage
    Session --> Storage
```

**Why the key never touches the page:** the API key is read only by the service worker. The LeetCode page and the content script send the problem and code as a message and get a checked lesson script back.

**Why a shadow DOM:** LeetCode's styles and DryRun's styles can't leak into each other. The content script finds the tab bar by its tab names, not by class names, so a LeetCode class rename doesn't break it, and it adds the tab back whenever LeetCode redraws the page.

**Why a lesson script:** the model never draws anything itself. It returns plain data (templates and actions), checked against a JSON schema, and the whiteboard decides how to draw it. That keeps the drawing consistent and the timing smooth.

## Folder structure

```
src/
├── features/
│   ├── popup/
│   │   ├── components/   PopupApp, WhiteboardSwitch, SitePicker, ModelPicker, ApiKeyField, LanguagePicker
│   │   ├── hooks/        useModelOptions
│   │   ├── styles/       one CSS file per component
│   │   └── interfaces/   one props interface per component
│   ├── lesson/
│   │   ├── components/   LessonIntro, KeyPoints, StepNarration
│   │   ├── hooks/        useLessonPlayer
│   │   ├── styles/
│   │   └── interfaces/
│   ├── templates/
│   │   ├── components/   ArrayTemplate, HashTableTemplate, TraceTableTemplate, RecursionTreeTemplate, StackTemplate
│   │   ├── styles/
│   │   └── interfaces/
│   ├── freeform/
│   │   ├── components/   FreeformSketch
│   │   ├── styles/
│   │   └── interfaces/
│   ├── handwriting/
│   │   ├── components/   HandwrittenText, SketchBox
│   │   ├── hooks/        useWrittenLetters, useRoughOutline
│   │   ├── styles/
│   │   └── interfaces/
│   └── whiteboard/
│       ├── components/   WhiteboardApp, BoardCanvas
│       ├── hooks/        useWhiteboardSession
│       ├── styles/
│       └── interfaces/
├── shared/
│   ├── hooks/            useSettings, useElementSize
│   ├── styles/           theme, page mount styles
│   ├── types/            settings, lesson script, board state, problem, messages
│   └── interfaces/       ModelOption, SettingsState, ElementSize
├── services/
│   ├── ai/               model list, Claude client, lesson schema, generator, checker
│   ├── lesson/           lesson beats, board builder
│   └── storage/          settings storage, lesson storage
├── sites/
│   ├── leetcode/         tab bar finder, problem reader
│   └── hackerrank/       next
├── content/              content script: tab button, shadow DOM mount, re-render watcher, styles, font
├── background/           service worker
├── prompts/              lesson script prompt
└── pages/                popup page
```

No component carries inline CSS. Each component's CSS lives in its feature's `styles` folder. The popup imports its CSS normally; the whiteboard's CSS is injected into the shadow root.

## Tech stack

| Tool | What it does in DryRun |
|---|---|
| React 19 + TypeScript | Popup and whiteboard UI |
| Vite 8 + CRXJS | Builds the Manifest V3 extension with hot reload in development |
| Rough.js | Hand-drawn outlines for every template cell and box |
| Caveat (Fontsource) | Handwriting font, written letter by letter |
| Anthropic TypeScript SDK | Calls Claude from the service worker with structured JSON output |
| chrome.storage.local | Settings, API key and saved lessons, all kept in your browser |

### Models

The popup offers Claude Opus 5.6 (default), Claude Sonnet 5.6, Claude Haiku 5.5 and Claude Fable 5.2. Requests use structured outputs, medium effort and, except on Haiku, Anthropic's server-side refusal fallback. Claude Opus 5.6 and Claude Fable 5.2 need an Anthropic account with 30-day data retention; under zero data retention, pick another model.

## Local setup

You need Node.js 22 or newer, Chrome, and an Anthropic API key from the [Claude Console](https://platform.claude.com/).

1. Clone the repo and install packages:

   ```bash
   git clone https://github.com/FlemingJohn/Dry-Run.git
   cd Dry-Run
   npm install
   ```

2. Build the extension:

   ```bash
   npm run build
   ```

3. Open `chrome://extensions`, turn on **Developer mode**, press **Load unpacked** and pick the `dist` folder.
4. Click the DryRun icon, paste your API key, and pick a model and a language.
5. Open any LeetCode problem, for example Two Sum, write a solution, open the **Whiteboard** tab and press **Explain my code**.

For development with hot reload, run `npm run dev` and load the `dist` folder the same way.

## Privacy

- Your API key is stored in `chrome.storage.local` in your browser and is read only by the extension's service worker.
- The problem text and your code go only to the Anthropic API, and only when you press **Explain my code**.
- Lessons are saved locally per problem. Nothing is sent to any other server.

## Roadmap

- HackerRank support through `src/sites/hackerrank`.
- More templates: linked list, grid, graph, heap, two-pointer window.
- Ask a follow-up question on the board.
- More languages.

## License

[MIT](LICENSE) © 2026 Fleming John
