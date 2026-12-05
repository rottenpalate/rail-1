<div align="center">

# ✦ TypeDeck

**A theme-aware, glassmorphic icon dock, message navigator, context/cache analyzer, auto-hider, and writing toolkit for SillyTavern.**

![Platform](https://img.shields.io/badge/SillyTavern-UI%20Extension-111418?style=flat-square&logoColor=white)
![Client-Side](https://img.shields.io/badge/Runtime-100%25%20Client--Side-111418?style=flat-square)
![Mobile](https://img.shields.io/badge/Layout-Mobile%20%26%20Desktop-111418?style=flat-square)

*Built to keep every essential roleplay control one thumb-tap away.*

</div>

---

## ◈ Overview

**TypeDeck** restyles SillyTavern's chat input into a frosted, theme-aware glass bar paired with a customizable icon dock and a live context progress bar. Instead of digging through nested sidebars mid-scene, switchers, lorebook toggles, preset sliders, chat summaries, auto-hide context trimming, message navigation, and prompt cache diagnostics open right above your keyboard and automatically adapt to your active SillyTavern theme.

---

## ◈ Features

| Module | What It Does |
| :--- | :--- |
| **Theme-Aware Glass UI** | Automatically pulls colors from your active SillyTavern theme with frosted glassmorphism across the dock, input bar, popovers, and modals. |
| **Context Usage Progress Bar** | Toggleable slim bar above the dock that tracks token usage against your active preset's context cap (shifting amber at 75% and red at 90%) with a live `Cache XX%` pill. Tap it to open the Cache Analyzer. |
| **Auto-Hide & Context Trim** | Located inside **Chat Summary**. Automatically batch-hides older messages once context hits your chosen % threshold (keeping the last *N* messages visible), with an optional **Summarize Before Hiding** toggle, **Trim & Hide Now**, and **Unhide All**. |
| **Prompt Cache Analyzer** | Compares each turn's prompt prefix against the previous turn to calculate **Prefix Stability %** and reusable tokens, auto-diagnoses breaks, and shows collapsible **How to Fix** tips and **Before / After** diff snippets. |
| **Tap-to-Fix Source Router** | Tap **Open Source to Fix** on the breakpoint (or tap any row in **Prompt Blocks**) to jump straight to the matching chat message, Chat Summary, Author's Note, Prompt Manager entry, or Quick Lore. |
| **Cache Warmer & Simulator** | Includes a live 5-minute TTL countdown with a manual **Warm (1 tok)** ping button, plus a **0-API-cost Cache Simulator** to preview how Depth 1 / Depth 4 / Top injections or mid-chat edits affect cache hits. |
| **Message Navigator** | Paginated chat browser with live text, speaker, and `#id` search. Tap any message to jump directly to it (even unloaded older messages) with a highlight flash. |
| **Auto-Close Markdown** | Mobile-safe auto-pairing for `""`, `**`, `()`, `[]`, and `` `` `` with selection wrapping, `**bold**` expansion, skip-over, and empty-pair backspace. |
| **Quick Characters** | Search characters by name or tags, browse **Recently Used**, and switch with avatar previews and a confirmation toast. |
| **Quick Personas** | Instant persona switcher with avatars, search, and exact avatar-ID targeting. |
| **Quick Connections** | Switch **Connection Manager** profiles on the fly with search, **Recently Used**, and a switch confirmation toast. |
| **Quick Lore** | View and swap **Character**, **Persona**, and **Chat-only** lorebooks, toggle **Global** books, and expand active books to toggle or quick-edit entries inline. |
| **Quick Preset** | Switch active Chat Completion presets, slide **Temperature**, adjust **Context Size** / **Max Response**, and filter + toggle **Prompt Manager** blocks live. |
| **Chat Summary** | Summarize any message range (`From #` → `To #`) with **Custom Summary Prompts**, **Append / Replace** modes, cache-friendly prompt injection, and configurable reminder badges. |
| **Chat Options & Nav** | Toggle the Context Bar and Auto-Close Markdown, plus quick shortcuts for Author's Note, Manage Chats, New Chat, Delete Mode, Home, Regenerate, Continue, Impersonate, and Jump to Top/Bottom. |
| **Customizable Dock** | Toggle any icon on/off and reorder them anytime from **Extensions → TypeDeck** or inside **Chat Options**. |

---

## ◈ Installation

### Option 1 — SillyTavern Extension Installer
1. Open SillyTavern and go to **Extensions → Install extension**.
2. Paste the repository URL:
   ```text
   https://github.com/rottenpalate/rail-1.git
   ```
3. Click **Install** and reload the page.

### Option 2 — Manual Install
1. Clone this repository into your SillyTavern extensions folder:
   ```bash
   cd data/default-user/extensions
   git clone https://github.com/rottenpalate/rail-1.git
   ```
2. Reload SillyTavern.

---

## ◈ Usage Notes

* **Auto-Hide & Context Trim:** Open **Chat Summary → Auto-Hide & Context Trim** to enable automatic batch-hiding at your chosen context percentage (default `80%`, keeping the last `10` messages visible). Enable **Summarize Before Hiding** to automatically append a summary of the hidden chunk before hiding it.
* **Customizing the Dock:** Open **Extensions → TypeDeck → Customize TypeDeck Icons** (or tap the **Wrench** icon → *Customize TypeDeck Icons*). Changes save immediately.
* **Context Bar & Cache Analyzer:** Send two messages in a chat to capture a baseline and see your live `Cache XX%` pill. Note that if **Squash System Messages** is enabled in your preset or a break comes from a dynamic/unresolved `{{macro}}`, multiple prompts merge into one block so Tap-to-Fix will fall back to opening **Prompt Manager** or **Quick Lore**.
* **Cache Warmer:** Strictly manual-tap—it sends a 1-token quiet ping to refresh your provider's prompt cache TTL (note that it still counts as 1 API request).
* **Message Navigator:** Opens on the latest page so recent messages are visible right away. Type `#12` (or `12`) to jump straight to a message ID, or type any keyword or character name to filter the whole chat.
* **Auto-Close Markdown & Context Bar Toggles:** Both are enabled by default and can be toggled anytime inside **Chat Options** (Wrench icon) or **Extensions → TypeDeck**.
* **Summary Injection:** Summaries are stored per chat in chat metadata and default to **System (Cache-friendly)** so your prompt cache stays intact between turns.

---

## ◈ File Structure

```text
rail-1/
├── manifest.json
├── index.js
├── style.css
└── README.md
```

---

<div align="center">
<sub>Built for fast, distraction-free roleplay.</sub>
</div>
