<div align="center">

# ✦ TypeDeck

**A theme-aware, glassmorphic icon dock, message navigator, and writing toolkit for SillyTavern.**

![Platform](https://img.shields.io/badge/SillyTavern-UI%20Extension-111418?style=flat-square&logoColor=white)
![Client-Side](https://img.shields.io/badge/Runtime-100%25%20Client--Side-111418?style=flat-square)
![Mobile](https://img.shields.io/badge/Layout-Mobile%20%26%20Desktop-111418?style=flat-square)

*Built to keep every essential roleplay control one thumb-tap away.*

</div>

---

## ◈ Overview

**TypeDeck** restyles SillyTavern's chat input into a frosted, theme-aware glass bar paired with a customizable icon dock. Instead of digging through nested sidebars mid-scene, switchers, lorebook toggles, preset sliders, chat summaries, and message navigation open right above your keyboard and automatically adapt to your active SillyTavern theme.

---

## ◈ Features

| Module | What It Does |
| :--- | :--- |
| **Theme-Aware Glass UI** | Automatically pulls colors from your active SillyTavern theme with frosted glassmorphism across the dock, popovers, and modals. |
| **Customizable Dock** | Toggle icons on/off and reorder them anytime from **Extensions → TypeDeck** or inside the **Chat Options** popover. |
| **Message Navigator** | Paginated chat browser with live text, speaker, and `#id` search. Tap any message to jump directly to it (even unloaded older messages) with a highlight flash. |
| **Auto-Close Markdown** | Mobile-safe auto-pairing for `""`, `**`, `()`, `[]`, and `` `` `` with selection wrapping, `**bold**` expansion, skip-over, and empty-pair backspace. |
| **Quick Characters** | Search characters by name or tags, browse **Recently Used**, and switch with avatar previews and a confirmation toast. |
| **Quick Personas** | Instant persona switcher with avatars, search, and exact avatar-ID targeting. |
| **Quick Connections** | Switch **Connection Manager** profiles on the fly with search, **Recently Used**, and a switch confirmation toast. |
| **Quick Lore** | View and swap **Character**, **Persona**, and **Chat-only** lorebooks, toggle **Global** books, and expand active books to toggle or quick-edit entries inline. |
| **Quick Preset** | Switch active Chat Completion presets, slide **Temperature**, adjust **Context Size** / **Max Response**, and filter + toggle **Prompt Manager** blocks live. |
| **Chat Summary** | Summarize any message range (`From #` → `To #`) with **Custom Summary Prompts**, **Append / Replace** modes, cache-friendly prompt injection, and configurable reminder badges. |
| **Chat Options & Nav** | Quick shortcuts for Author's Note, Manage Chats, New Chat, Delete Mode, Home, Regenerate, Continue, Impersonate, and Jump to Top/Bottom. |

---

## ◈ Installation

### Option 1 — SillyTavern Extension Installer
1. Open SillyTavern and go to **Extensions → Install extension**.
2. Paste the repository URL:
   ```text
   [https://github.com/rottenpalate/rail-1.git](https://github.com/rottenpalate/rail-1.git)
   ```
3. Click **Install** and reload the page.

### Option 2 — Manual Install
1. Clone this repository into your SillyTavern extensions folder:
   ```bash
   cd data/default-user/extensions
   git clone [https://github.com/rottenpalate/rail-1.git](https://github.com/rottenpalate/rail-1.git)
   ```
2. Reload SillyTavern.

---

## ◈ Usage Notes

* **Customizing the Dock:** Open **Extensions → TypeDeck → Customize TypeDeck Icons** (or tap the **Wrench** icon → *Customize TypeDeck Icons*). Changes save immediately.
* **Message Navigator:** Opens on the latest page so recent messages are visible right away. Type `#12` (or just `12`) to jump straight to a message ID, or type any keyword or character name to filter the whole chat.
* **Auto-Close Markdown:** Enabled by default and toggleable inside **Chat Options** (Wrench icon) or **Extensions → TypeDeck**.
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
