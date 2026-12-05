<div align="center">

# ✦ TypeDeck

**A theme-aware, glassmorphic icon dock, message navigator, prompt cache analyzer, and all-in-one roleplay toolkit for SillyTavern.**

![Platform](https://img.shields.io/badge/SillyTavern-UI%20Extension-111418?style=flat-square&logoColor=white)
![Client-Side](https://img.shields.io/badge/Runtime-100%25%20Client--Side-111418?style=flat-square)
![Mobile](https://img.shields.io/badge/Layout-Mobile%20%26%20Desktop-111418?style=flat-square)

*Built to keep every essential roleplay control one thumb-tap away.*

</div>

---

## ◈ Overview

**TypeDeck** restyles SillyTavern's chat input into a frosted, theme-aware glass bar paired with a customizable icon dock and a preset-aware context progress bar. Switch characters, tweak presets, browse messages, inspect prompt cache breaks, auto-hide old context, and turn chat summaries into structured memory lorebooks—all without digging through nested sidebars.

---

## ◈ Features

| Module | What It Does |
| :--- | :--- |
| **Theme-Aware Glass UI** | Frosted glass dock, popovers, and modals that automatically pull colors from your active SillyTavern theme. |
| **Context Progress Bar** | Toggleable, preset-aware token bar above the dock showing spent vs. max context (amber at 75%, red at 90%) + live `Cache XX%` pill. |
| **Prompt Cache Analyzer** | Compares consecutive prompts to measure **Prefix Stability %**, diagnose breaks (*Rolling Cutoff*, *Early Mutation*, *Late System Injection*), and includes **How to Fix** advice, **Tap-to-Fix** source jumping, a **1-token Cache Warmer + 5-min TTL timer**, and a **0-cost Cache Simulator**. |
| **Chat Summary & Settings** | Summarize any message range (`From #` → `To #`) with **Restore Previous**, **Target Length (`{{words}}`)**, **API Response Length**, **Max Messages per Request**, **Raw vs. Classic** prompt builder, **No WI/AN**, **Pause**, **Dedicated Summary Connection Profile** (use a cheaper model without switching your main chat), and **Auto-Summarize** by message count or word count. |
| **Auto-Hide Context Guard** | Automatically batch-hides older messages once you hit your chosen context % while keeping your last *N* messages visible—with an optional **Summarize Before Hiding** toggle and 1-tap **Unhide All**. |
| **Memory Lorebook Builder** | Converts your Saved Summary into a structured SillyTavern chat-memory lorebook (auto-creating a new chat book or updating an existing one) and attaches it to **This Chat Only**. Ships with the **SIMPLE Chat Lorebook v2** template & rules by **@yhul** (Discord), or upload your own custom `.json` template. |
| **Message Navigator** | Paginated chat browser with live text, speaker, and `#id` search—tap any message to jump straight to it (even unloaded older ones). |
| **Auto-Close Markdown** | Mobile-safe auto-pairing for `""`, `**`, `()`, `[]`, and `` `` `` with selection wrapping, `**bold**` expansion, skip-over, and empty-pair backspace. |
| **Quick Switchers & Editors** | Fast popovers for **Characters**, **Personas**, **Connection Profiles**, **Quick Lore** (inline entry toggle & edit), **Quick Preset** (Temp, Context, Max Response, Prompt Manager toggles), and **Chat Options**. |
| **Fully Customizable Dock** | Toggle or reorder any icon anytime from **Extensions → TypeDeck** or **Chat Options**. |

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
```bash
cd data/default-user/extensions
git clone https://github.com/rottenpalate/rail-1.git
```
Reload SillyTavern.

---

## ◈ Credits

* **Memory Lorebook Builder Default Template & Rules:** Credit to **@yhul** on Discord for *SIMPLE Chat Lorebook - Blank v2* and the structured chat-memory lorebook rules. Users can also select any existing lorebook or upload a custom `.json` template inside the builder dropdown.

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
