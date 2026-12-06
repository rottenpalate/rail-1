(() => {
  const EXT_KEY = 'typedeck';
  const SUMMARY_PROMPT_KEY = 'td_chat_summary_prompt';
  const NAV_PAGE_SIZE = 10;
  const DEFAULT_SUM_INSTRUCTION = "Summarize the following roleplay excerpt into a compact, factual third-person record (EVENTS + STATE). Use full proper names in every bullet, past tense for events and present tense for current state. Capture actions taken, outcomes, location changes, relationship shifts, items gained/lost, and unresolved threads. Limit the summary to {{words}} words or less. Output only the summary with no meta commentary.";
  const YHUL_LOREBOOK_TEMPLATE = {"entries": {"0": {"uid": 0, "key": [], "keysecondary": [], "comment": "\u2605 NOW \u2014 always on (blue)", "content": "\u2501\u2501 RIGHT NOW \u2501\u2501\nCondition: <injuries, curses, exhaustion \u2014 anything still affecting {{user}}>\nNot saying (background): <at most one or two things {{user}} is keeping quiet, and from whom>\nDon't forget: <the one thing the bot keeps getting wrong>\n\n\u2501\u2501 THIS CHAPTER \u2501\u2501\n1. <Full Name> did <what>; <what happened as a result>.\n2. <Full Name> did <what>; <what happened as a result>.\n3. \n\n\u2501\u2501 STILL OPEN (background threads: they can wait, drift, or go dormant; never force them into a scene) \u2501\u2501\n- <a promise, threat, or question nobody has answered yet>\n- <another one \u2014 keep this list to two or three>\n\nEverything above is background context. Characters don't need to act on, mention, or resolve any of it in a given reply.", "constant": true, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 100, "position": 4, "disable": false, "excludeRecursion": true, "preventRecursion": true, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 2, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": null, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 0, "cooldown": 0, "delay": 0, "displayIndex": 0, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "1": {"uid": 1, "key": ["<chapter name>", "<a place only this chapter used>", "<a thing only this chapter used>"], "keysecondary": [], "comment": "Chapter 1 \u2014 <name it>", "content": "WHAT HAPPENED\n1. <Full Name> did <what>; <result>.\n2. <Full Name> did <what>; <result>.\n3. <Full Name> did <what>; <result>.\n\nWHAT IT CHANGED\n- <something about the world or the cast that is now permanently different>\n- <something from this chapter that could still come back later>", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 50, "position": 4, "disable": false, "excludeRecursion": false, "preventRecursion": false, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": 3, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 5, "cooldown": 0, "delay": 0, "displayIndex": 1, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "2": {"uid": 2, "key": ["<chapter name>"], "keysecondary": [], "comment": "Chapter \u2014 COPY ME (turn on when used)", "content": "WHAT HAPPENED\n1. \n2. \n3. \n\nWHAT IT CHANGED\n- \n- ", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 50, "position": 4, "disable": true, "excludeRecursion": false, "preventRecursion": false, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": 3, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 5, "cooldown": 0, "delay": 0, "displayIndex": 2, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "3": {"uid": 3, "key": ["<Full Name>", "<first name>", "<last name>", "<nickname>"], "keysecondary": [], "comment": "Person \u2014 <Name>", "content": "Feels about {{user}}: <one line \u2014 warm, wary, obsessed, furious, whatever it is now>\nBetween them: <the current state of the relationship, and the last big moment in it>\nHasn't said (background): <one thing this person feels or wants but hasn't admitted out loud \u2014 it can stay unsaid>\nNow knows: <what they learned during this story that they didn't know before>\nStill doesn't know: <what is being kept from them>\nOwes / is owed: <promises, debts, threats>\nRight now: <injured, missing, elsewhere \u2014 only if it matters>\n\nDon't retcon what has happened between them. Feelings can still warm, cool, or stall naturally from here.", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 50, "position": 4, "disable": false, "excludeRecursion": false, "preventRecursion": false, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": 3, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 5, "cooldown": 0, "delay": 0, "displayIndex": 3, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "4": {"uid": 4, "key": ["<Full Name>"], "keysecondary": [], "comment": "Person \u2014 COPY ME (turn on when used)", "content": "Feels about {{user}}: \nBetween them: \nHasn't said (background): \nNow knows: \nStill doesn't know: \nOwes / is owed: \nRight now: \n\nDon't retcon what has happened between them. Feelings can still warm, cool, or stall naturally from here.", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 50, "position": 4, "disable": true, "excludeRecursion": false, "preventRecursion": false, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": 3, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 5, "cooldown": 0, "delay": 0, "displayIndex": 4, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "5": {"uid": 5, "key": ["<Place Name>", "<something inside it people mention>", "<what characters call it casually>"], "keysecondary": [], "comment": "Place \u2014 <Name>", "content": "Looks and feels like: <2-3 details the bot should keep reusing so it stops re-describing the place differently>\nUsually here: <who you normally run into>\nRules: <what you can't do here, or what's dangerous about it>\nChanged: <damage, new occupants, anything the story altered>", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 50, "position": 4, "disable": false, "excludeRecursion": false, "preventRecursion": false, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": 3, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 5, "cooldown": 0, "delay": 0, "displayIndex": 5, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "6": {"uid": 6, "key": ["<Place Name>"], "keysecondary": [], "comment": "Place \u2014 COPY ME (turn on when used)", "content": "Looks and feels like: \nUsually here: \nRules: \nChanged: ", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 50, "position": 4, "disable": true, "excludeRecursion": false, "preventRecursion": false, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": 3, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 5, "cooldown": 0, "delay": 0, "displayIndex": 6, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}, "7": {"uid": 7, "key": [], "keysecondary": [], "comment": "\u2606 READ ME FIRST \u2014 delete when done", "content": "HOW TO USE THIS BOOK (Template by @yhul on Discord)\n\nBLUE (always on) \u2014 just the NOW entry. Keep it short. Overwrite it, never add to the bottom.\nGREEN (keyword) \u2014 everything else. Free until a keyword shows up in chat.\n\nDelete this entry once you've got the hang of it.", "constant": false, "vectorized": false, "selective": true, "selectiveLogic": 0, "addMemo": true, "order": 1, "position": 0, "disable": true, "excludeRecursion": true, "preventRecursion": true, "delayUntilRecursion": false, "probability": 100, "useProbability": true, "depth": 4, "group": "", "groupOverride": false, "groupWeight": 100, "scanDepth": null, "caseSensitive": null, "matchWholeWords": null, "useGroupScoring": null, "automationId": "", "role": 0, "sticky": 0, "cooldown": 0, "delay": 0, "displayIndex": 7, "ignoreBudget": false, "matchPersonaDescription": false, "matchCharacterDescription": false, "matchCharacterPersonality": false, "matchCharacterDepthPrompt": false, "matchScenario": false, "matchCreatorNotes": false, "outletName": "", "triggers": [], "characterFilter": {"isExclude": false, "names": [], "tags": []}}}};
  const DEFAULT_LORE_BUILDER_PROMPT = "You are filling in a SillyTavern chat-memory lorebook from a roleplay summary. Output ONE valid JSON file, nothing else (optionally followed by a brief changelog note after the JSON block).\n\nINPUTS I'M GIVING YOU\n1. BLANK TEMPLATE: the \"SIMPLE Chat Lorebook - Blank v2\" JSON (use its entries as your field templates).\n2. SUMMARY: EVENTS + STATE output from the Summarize tool.\n3. EXISTING BOOK (optional): if attached, UPDATE it instead of starting fresh.\n4. NAMES: Bot character = {{BOT_NAME}}. My persona = {{PERSONA_NAME}}. Other lorebooks running alongside this one: {{OTHER_BOOKS}}.\n\nOUTPUT FORMAT\n- Exactly the template's shape: {\"entries\": {\"0\": {...}, \"1\": {...}}}. No \"name\" or \"description\" wrapper; SillyTavern names the book from the filename.\n- Every entry has the exact same field set as the template entries. Don't add or remove fields.\n- \"uid\" and \"displayIndex\" both run 0,1,2\u2026 in display order, and the \"entries\" object keys match the uid.\n- Keep the template's settings. NOW: constant true, depth 2, order 100, sticky 0. Chapter/Person/Place: constant false, position 4, depth 4, order 50, sticky 5, scanDepth 3.\n- Set \"matchWholeWords\": true on every keyed entry.\n- Keep the template's three COPY ME entries and the READ ME entry at the end, all with \"disable\": true.\n\nENTRY ORDER\nNOW \u2192 Chapters (oldest first) \u2192 Persons (bot first, then by importance) \u2192 story-state entries \u2192 Places \u2192 disabled old versions \u2192 COPY ME \u00d73 \u2192 READ ME.\n\nWRITING RULES (all entries)\n- Use full proper names in every line, never pronouns alone. Keep it third person, past tense for events and present tense for state.\n- One job per entry: Chapters hold WHAT HAPPENED, Person entries hold what is TRUE NOW. Never store the same fact in both. When in doubt, the fact goes in the Person entry.\n- No prose flourishes, speculation, or invented details. Leave a field out rather than fill it with filler.\n- Never invent dates or times.\n\nNOW ENTRY (always on: keep it to ~350 tokens max)\n- Condition: 1\u20132 lines covering injuries, clothing or appearance that matter, active effects, and who's holding what.\n- Not saying (background): 1\u20132 lines MAX. Pick the secrets that matter most to the plot.\n- STILL OPEN: 2\u20133 threads MAX. Prefer scheduled or concrete things (an appointment, a planned outing) over unexplained mysteries, because mysteries make the bot force drama. Move lesser threads into the relevant Person entry instead.\n- Keep the template's STILL OPEN header and the closing \"Everything above is background context\u2026\" line verbatim.\n- Don't use the template's THIS CHAPTER section in NOW; events go in Chapter entries.\n- When updating, OVERWRITE NOW completely. Don't append.\n\nCHAPTER ENTRIES (~150\u2013250 tokens each)\n- 4\u20138 numbered beats under WHAT HAPPENED, plus 1\u20132 lines under WHAT IT CHANGED.\n- If a summary covers distinct phases (different locations or a big time jump), split it into two chapters.\n- If the summary repeats events already covered by an earlier chapter, skip them.\n- If the RP time-skipped past an event (e.g. a meeting), say in one line that it happened off-screen and needs no revisiting.\n\nPERSON ENTRIES\n- Use the template fields: Feels about {{PERSONA_NAME}} / Between them / Hasn't said (background) / Now knows / Still doesn't know / Owes / is owed / Right now. Add \"Who:\" first for minor characters, and \"Own history:\" for the bot's own backstory if revealed.\n- End every major character's entry with the template's line: \"Don't retcon what has happened between them. Feelings can still warm, cool, or stall naturally from here.\" Tiny one-line NPCs (a barista, an assistant) can skip it.\n- Minor characters get 1\u20133 lines total.\n- If two characters share a name (e.g. two Marcuses), label each entry \"(not the other X)\".\n- If a character already has a profile in another running lorebook, title the entry \"Story state \u2014 [Name] (other book has their profile)\" and open with \"In this story only (who they are comes from their profile entry):\". Then list ONLY this chat's events, with no appearance or personality.\n\nPLACE ENTRIES\n- Looks and feels like: 2\u20133 reusable details. Usually here / Rules (only if real) / Changed.\n\nKEYWORDS (the most important part)\n- Never use the bot's name or my persona's name as a key, or any word that appears in nearly every message. Otherwise the entry never turns off.\n- Person: first name, surname, nickname, and maybe one unique thing tied only to them.\n- Place: its proper name, plus one or two distinctive objects inside it.\n- Chapter: 5\u201310 one-off details that ONLY that chapter used (a specific bar name, a brand, a nickname, a city visited once). No main-cast names, home locations, or things discussed every scene.\n- Banned: words under 4 letters, and plain words that fire constantly (office, door, car, phone, heat, bed, house).\n- Add plural forms where natural (churro + churros), since whole-word matching won't match plurals.\n- Avoid giving two entries the same key unless they really should fire together.\n- If the bot's surname appears inside other keys or phrases (e.g. a company name), expect that entry to fire often. That's acceptable only for the bot's own entry.\n\nUPDATING AN EXISTING BOOK\n- Overwrite NOW.\n- Add a new Chapter for the new events.\n- Rewrite affected Person/Place entries to merge old and new: keep what's still true, drop what's resolved, and don't duplicate.\n- Add entries for newly important characters or places.\n- If old chapters have grown past ~300 tokens, write compact replacements and set the old ones to \"disable\": true, renamed \"(OFF, full version) \u2026\". Don't delete them.\n- Keep the bot's Person entry as the most complete source of current relationship state. Condense it rather than letting it grow past ~600 tokens.\n\nAFTER THE JSON\nUnder the JSON block, give a short plain-text list: entries added or changed, any keys you deliberately avoided and why, and anything in the summary you weren't sure how to place.";

  const DRAFT_STORAGE_KEY = 'td_chat_drafts_v1';
  const MAX_SAVED_DRAFTS = 80;

  const AUTOCLOSE_PAIRS = {
    '"': '"',
    '*': '*',
    '(': ')',
    '[': ']',
    '{': '}',
    '`': '`',
  };
  const AUTOCLOSE_CLOSERS = new Set(Object.values(AUTOCLOSE_PAIRS));

  let activePopover = null;
  let wiModuleCache = null;
  let toastTimer = null;
  let autocloseBound = false;
  let autoDraftBound = false;
  let draftSaveTimer = null;
  let autoHideRunning = false;
  let navPage = 1;
  let navQuery = '';
  let ttlTimerHandle = null;

  // Context & Cache Analyzer state (per active chat session)
  let ctxState = {
    usedTokens: 0,
    maxTokens: 32768,
    isExact: false,
  };

  let cacheState = {
    prevPrompt: null,
    currPrompt: null,
    analysis: null,
    providerUsage: null,
    capturedAt: null,
    lastActivityAt: null,
  };

  function getCtx() {
    return SillyTavern.getContext();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripPreview(text = '') {
    return String(text)
      .replace(/<[^>]*>/g, ' ')
      .replace(/[*_~`#>]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function formatTokens(n) {
    const num = Math.max(0, Math.round(Number(n) || 0));
    if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return String(num);
  }

  function estimateTokens(text = '') {
    const len = String(text).length;
    return len ? Math.ceil(len / 3.8) : 0;
  }

  async function countTokensSafe(text = '') {
    const str = String(text || '');
    if (!str) return 0;
    const ctx = getCtx();
    try {
      if (typeof ctx.getTokenCountAsync === 'function') {
        const res = await ctx.getTokenCountAsync(str);
        if (typeof res === 'number' && !Number.isNaN(res)) return res;
      }
    } catch {
      // Fallback to fast heuristic
    }
    return estimateTokens(str);
  }

  function getActiveMaxContext() {
    const ctx = getCtx();
    if (typeof ctx.getMaxContextSize === 'function') {
      const val = Number(ctx.getMaxContextSize());
      if (val > 0) return val;
    }
    const domVal = parseInt(document.getElementById('openai_max_context')?.value || '', 10);
    if (domVal > 0) return domVal;
    if (Number(ctx.maxContext) > 0) return Number(ctx.maxContext);
    return 32768;
  }

  function notify(message, title = '', type = 'success') {
    if (typeof window.toastr !== 'undefined' && typeof window.toastr[type] === 'function') {
      window.toastr[type](message, title);
      return;
    }
    let el = document.getElementById('td-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'td-toast';
      document.body.appendChild(el);
    }
    el.textContent = title ? `${title}: ${message}` : message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  async function getWorldInfoModule() {
    if (wiModuleCache) return wiModuleCache;
    try {
      wiModuleCache = await import('/scripts/world-info.js');
    } catch {
      wiModuleCache = {};
    }
    return wiModuleCache;
  }

  async function loadBookData(name) {
    const wi = await getWorldInfoModule();
    if (typeof wi.loadWorldInfo === 'function') {
      return await wi.loadWorldInfo(name);
    }
    const ctx = getCtx();
    const res = await fetch('/api/worldinfo/get', {
      method: 'POST',
      headers: ctx.getRequestHeaders?.() || { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    return res.ok ? await res.json() : null;
  }

  async function saveBookData(name, data) {
    const wi = await getWorldInfoModule();
    if (typeof wi.saveWorldInfo === 'function') {
      await wi.saveWorldInfo(name, data, true);
      return;
    }
    const ctx = getCtx();
    await fetch('/api/worldinfo/edit', {
      method: 'POST',
      headers: ctx.getRequestHeaders?.() || { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, data }),
    });
  }

  async function runSlash(cmd, fallbackSelector = null) {
    const ctx = getCtx();
    try {
      if (typeof ctx.executeSlashCommandsWithOptions === 'function') {
        await ctx.executeSlashCommandsWithOptions(cmd, { handleParserErrors: false });
        return true;
      }
      if (typeof ctx.executeSlashCommands === 'function') {
        await ctx.executeSlashCommands(cmd);
        return true;
      }
    } catch (err) {
      console.warn('[TypeDeck] Slash cmd failed:', cmd, err);
    }
    if (fallbackSelector) {
      const el = document.querySelector(fallbackSelector);
      if (el) {
        el.click();
        return true;
      }
    }
    return false;
  }

  function clickFirst(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) {
        el.click();
        return true;
      }
    }
    return false;
  }

  function getDefaultConfig() {
    return {
      order: ICON_CATALOG.map(i => i.id),
      enabled: Object.fromEntries(ICON_CATALOG.map(i => [i.id, i.enabledByDefault])),
      recentPersonas: [],
      recentConnections: [],
      recentCharacters: [],
      summaryRemindEvery: 10,
      summaryUpdateEveryWords: 0,
      summaryTargetWords: 200,
      summaryResponseTokens: 0,
      summaryMaxMessages: 0,
      summaryPromptBuilder: 'raw', // 'raw' | 'classic'
      summaryNoWIAN: false,
      summaryPaused: false,
      summaryConnectionProfile: '',
      summaryInstruction: DEFAULT_SUM_INSTRUCTION,
      autocloseEnabled: true,
      autoDraftEnabled: true,
      contextBarEnabled: true,
      autoSummarizeEnabled: false,
      autoHideEnabled: false,
      autoHideThresholdPct: 80,
      autoHideKeepLast: 10,
      autoHideSummarize: true,
      impersonateMode: 'preset', // 'preset' | 'custom'
      customImpersonatePrompt: '',
      impersonateTemplates: [],
      continueMode: 'preset', // 'preset' | 'custom'
      customContinuePrompt: '',
      continueTemplates: [],
      loreBuilderTarget: '__auto__',
      loreBuilderTemplateMode: 'yhul', // 'yhul' | 'custom'
      loreBuilderCustomTemplate: '',
      loreBuilderPrompt: DEFAULT_LORE_BUILDER_PROMPT,
      loreBuilderClearSummary: true,
      loreBuilderAutoSync: false,
    };
  }

  function getConfig() {
    const ctx = getCtx();
    if (!ctx.extensionSettings[EXT_KEY]) {
      ctx.extensionSettings[EXT_KEY] = getDefaultConfig();
    }
    const cfg = ctx.extensionSettings[EXT_KEY];
    if (!Array.isArray(cfg.order)) cfg.order = [];
    if (!cfg.enabled) cfg.enabled = {};
    if (!Array.isArray(cfg.recentPersonas)) cfg.recentPersonas = [];
    if (!Array.isArray(cfg.recentConnections)) cfg.recentConnections = [];
    if (!Array.isArray(cfg.recentCharacters)) cfg.recentCharacters = [];
    if (typeof cfg.summaryRemindEvery !== 'number') cfg.summaryRemindEvery = 10;
    if (typeof cfg.summaryUpdateEveryWords !== 'number') cfg.summaryUpdateEveryWords = 0;
    if (typeof cfg.summaryTargetWords !== 'number') cfg.summaryTargetWords = 200;
    if (typeof cfg.summaryResponseTokens !== 'number') cfg.summaryResponseTokens = 0;
    if (typeof cfg.summaryMaxMessages !== 'number') cfg.summaryMaxMessages = 0;
    if (!cfg.summaryPromptBuilder) cfg.summaryPromptBuilder = 'raw';
    if (typeof cfg.summaryNoWIAN !== 'boolean') cfg.summaryNoWIAN = false;
    if (typeof cfg.summaryPaused !== 'boolean') cfg.summaryPaused = false;
    if (typeof cfg.summaryConnectionProfile !== 'string') cfg.summaryConnectionProfile = '';
    if (!cfg.summaryInstruction) cfg.summaryInstruction = DEFAULT_SUM_INSTRUCTION;
    if (typeof cfg.autocloseEnabled !== 'boolean') cfg.autocloseEnabled = true;
    if (typeof cfg.autoDraftEnabled !== 'boolean') cfg.autoDraftEnabled = true;
    if (typeof cfg.contextBarEnabled !== 'boolean') cfg.contextBarEnabled = true;
    if (typeof cfg.autoSummarizeEnabled !== 'boolean') cfg.autoSummarizeEnabled = false;
    if (typeof cfg.autoHideEnabled !== 'boolean') cfg.autoHideEnabled = false;
    if (typeof cfg.autoHideThresholdPct !== 'number') cfg.autoHideThresholdPct = 80;
    if (typeof cfg.autoHideKeepLast !== 'number') cfg.autoHideKeepLast = 10;
    if (typeof cfg.autoHideSummarize !== 'boolean') cfg.autoHideSummarize = true;
    if (cfg.impersonateMode !== 'preset' && cfg.impersonateMode !== 'custom') cfg.impersonateMode = 'preset';
    if (typeof cfg.customImpersonatePrompt !== 'string') cfg.customImpersonatePrompt = '';
    if (!Array.isArray(cfg.impersonateTemplates)) cfg.impersonateTemplates = [];
    if (cfg.continueMode !== 'preset' && cfg.continueMode !== 'custom') cfg.continueMode = 'preset';
    if (typeof cfg.customContinuePrompt !== 'string') cfg.customContinuePrompt = '';
    if (!Array.isArray(cfg.continueTemplates)) cfg.continueTemplates = [];
    if (!cfg.loreBuilderTarget) cfg.loreBuilderTarget = '__auto__';
    if (!cfg.loreBuilderTemplateMode) cfg.loreBuilderTemplateMode = 'yhul';
    if (typeof cfg.loreBuilderCustomTemplate !== 'string') cfg.loreBuilderCustomTemplate = '';
    if (!cfg.loreBuilderPrompt) cfg.loreBuilderPrompt = DEFAULT_LORE_BUILDER_PROMPT;
    if (typeof cfg.loreBuilderClearSummary !== 'boolean') cfg.loreBuilderClearSummary = true;
    if (typeof cfg.loreBuilderAutoSync !== 'boolean') cfg.loreBuilderAutoSync = false;

    const validIds = new Set(ICON_CATALOG.map(i => i.id));
    cfg.order = cfg.order.filter(id => validIds.has(id));

    for (const item of ICON_CATALOG) {
      if (!cfg.order.includes(item.id)) cfg.order.push(item.id);
      if (typeof cfg.enabled[item.id] !== 'boolean') cfg.enabled[item.id] = item.enabledByDefault;
    }
    return cfg;
  }

  function saveConfig(cfg) {
    const ctx = getCtx();
    ctx.extensionSettings[EXT_KEY] = cfg;
    ctx.saveSettingsDebounced?.();
  }

  function pushRecent(key, value) {
    if (!value) return;
    const cfg = getConfig();
    cfg[key] = [value, ...cfg[key].filter(v => v !== value)].slice(0, 6);
    saveConfig(cfg);
  }

  // === Context Usage Bar & Prompt Cache Analyzer ===
  function normalizePromptMessages(rawChat) {
    if (!Array.isArray(rawChat)) return [];
    return rawChat.map((m, idx) => {
      let content = '';
      if (typeof m?.content === 'string') {
        content = m.content;
      } else if (Array.isArray(m?.content)) {
        content = m.content
          .map(part => (typeof part === 'string' ? part : part?.text || '[media]'))
          .join('\n');
      } else if (m?.content != null) {
        content = JSON.stringify(m.content);
      }
      return {
        index: idx,
        role: String(m?.role || 'unknown'),
        name: m?.name ? String(m.name) : '',
        content,
        tokens: estimateTokens(content),
      };
    });
  }

  function buildDiffSnippet(beforeStr, afterStr) {
    const a = String(beforeStr || '');
    const b = String(afterStr || '');
    const minLen = Math.min(a.length, b.length);
    let diffPos = 0;
    while (diffPos < minLen && a[diffPos] === b[diffPos]) diffPos++;

    const start = Math.max(0, diffPos - 32);
    const slice = (str) => {
      const prefix = start > 0 ? '…' : '';
      const body = str.slice(start, diffPos + 96).replace(/\s+/g, ' ').trim();
      const suffix = str.length > diffPos + 96 ? '…' : '';
      return (prefix + body + suffix) || '(empty)';
    };

    return {
      diffPos,
      before: slice(a),
      after: slice(b),
    };
  }

  function buildFixAdvice(status, breakIdx, breakRole, diff, prev, curr) {
    const tips = [];
    const combinedDiff = `${diff?.before || ''} ${diff?.after || ''}`;
    const hasTimeOrDate =
      /\b\d{1,2}:\d{2}(:\d{2})?\b/.test(combinedDiff) ||
      /\b(mon|tue|wed|thu|fri|sat|sun|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i.test(combinedDiff) ||
      /\b\d{4}-\d{2}-\d{2}\b/.test(combinedDiff);

    if (status === 'healthy') {
      return ['Prefix is clean. Keep volatile lorebooks/Author’s Note near Depth 1–2 and avoid editing top system prompts mid-scene.'];
    }
    if (status === 'baseline') {
      return ['Send one more reply to compare turns, or use the Cache Simulator below right now.'];
    }
    if (status === 'rolling') {
      tips.push('Your chat exceeded Context Size, pushing the oldest message off the top and shifting every block after it.');
      tips.push('Fix: Open Chat Summary → enable Auto-Hide (or Summarize & Hide older messages), or raise Context Size in Quick Preset.');
      return tips;
    }
    if (hasTimeOrDate) {
      tips.push('Dynamic timestamp/date detected in the changed text.');
      tips.push('Fix: Remove {{time}}, {{date}}, {{weekday}}, or {{idle_duration}} from your System Prompt/Card, or move them to Depth 0–1.');
    }
    if (breakRole === 'system' && breakIdx === 0) {
      tips.push('The very first System Prompt block changed, busting 100% of the cache.');
      tips.push('Fix: Avoid toggling top Prompt Manager blocks mid-session and remove {{random}} / {{roll}} macros from your main prompt.');
    } else if (breakRole === 'system' && breakIdx > 0) {
      tips.push(`System injection at Block #${breakIdx} changed (likely a Lorebook entry, Author's Note, or Story Summary).`);
      tips.push('Fix: Move frequently-triggering Lorebooks and Author’s Note to In-Chat Depth 1–2, and only update Chat Summary every 15–20+ turns.');
    } else if (prev && curr && prev.length !== curr.length && breakIdx < prev.length - 1) {
      tips.push('A block was inserted or removed mid-prompt (often a keyword-triggered Lorebook entry).');
      tips.push('Fix: Set dynamic Lorebook entries to Depth 1–2 instead of Before/After Char Defs so they do not invalidate older chat history.');
    } else if (breakRole === 'user' || breakRole === 'assistant') {
      tips.push(`Earlier chat message at Block #${breakIdx} was edited, swiped, or deleted.`);
      tips.push('Fix: Normal if intentional—your next reply will re-establish the cached prefix from this point forward.');
    }

    if (!tips.length) {
      tips.push('Keep static instructions at the top and move any changing blocks (Author’s Note, dynamic lore, OOC) as close to the bottom as possible.');
    }
    return tips;
  }

  function analyzePromptCache(prev, curr) {
    const currTotalTokens = curr.reduce((sum, b) => sum + b.tokens, 0);

    if (!prev || !prev.length) {
      return {
        status: 'baseline',
        label: 'Baseline Captured',
        summary: 'First prompt recorded for this chat. Send another message to measure prefix cache stability.',
        fixes: buildFixAdvice('baseline'),
        cachedPct: null,
        reusableTokens: 0,
        totalTokens: currTotalTokens,
        matchedBlocks: curr.length,
        totalBlocks: curr.length,
        breakIdx: -1,
        diff: null,
      };
    }

    const minBlocks = Math.min(prev.length, curr.length);
    let breakIdx = -1;
    let reusableTokens = 0;

    for (let i = 0; i < minBlocks; i++) {
      if (prev[i].role === curr[i].role && prev[i].content === curr[i].content) {
        reusableTokens += curr[i].tokens;
      } else {
        breakIdx = i;
        break;
      }
    }

    const prevTotalTokens = Math.max(1, prev.reduce((sum, b) => sum + b.tokens, 0));

    if (breakIdx === -1) {
      if (curr.length >= prev.length) {
        const pct = Math.min(100, Math.round((reusableTokens / Math.max(1, currTotalTokens)) * 100));
        return {
          status: 'healthy',
          label: 'Prefix Intact',
          summary: `All ${prev.length} prior blocks matched identically. Only ${curr.length - prev.length} new block(s) appended at the end.`,
          fixes: buildFixAdvice('healthy'),
          cachedPct: pct,
          reusableTokens,
          totalTokens: currTotalTokens,
          matchedBlocks: prev.length,
          totalBlocks: curr.length,
          breakIdx: -1,
          diff: null,
        };
      } else {
        const pct = Math.min(100, Math.round((reusableTokens / prevTotalTokens) * 100));
        return {
          status: 'healthy',
          label: 'Prefix Intact (Shortened)',
          summary: `Prompt shortened from ${prev.length} to ${curr.length} blocks, but the remaining prefix is intact.`,
          fixes: buildFixAdvice('healthy'),
          cachedPct: pct,
          reusableTokens,
          totalTokens: currTotalTokens,
          matchedBlocks: curr.length,
          totalBlocks: curr.length,
          breakIdx: -1,
          diff: null,
        };
      }
    }

    const prevBlock = prev[breakIdx];
    const currBlock = curr[breakIdx];
    const diff = buildDiffSnippet(prevBlock.content, currBlock.content);
    if (prevBlock.role === currBlock.role && diff.diffPos > 0) {
      reusableTokens += estimateTokens(currBlock.content.slice(0, diff.diffPos));
    }

    const cachedPct = Math.min(100, Math.round((reusableTokens / Math.max(1, currTotalTokens)) * 100));

    const shifted =
      (prev[breakIdx + 1] && currBlock.content === prev[breakIdx + 1].content) ||
      (prev[breakIdx + 2] && currBlock.content === prev[breakIdx + 2].content);

    let status = 'mid';
    let label = 'Mid-Prompt Change';
    let summary = `Cache broke at Block #${breakIdx} (${currBlock.role}), invalidating ${100 - cachedPct}% of the prompt.`;

    if (shifted) {
      status = 'rolling';
      label = 'Rolling Cutoff';
      summary = `Oldest messages shifted out at Block #${breakIdx} because the chat hit your context limit.`;
    } else if (breakIdx <= 3 || cachedPct < 50) {
      status = 'early';
      label = 'Early Mutation';
      summary = `Cache broke early at Block #${breakIdx} (${currBlock.role}), invalidating ${100 - cachedPct}% of the prompt.`;
    } else if (currBlock.role === 'system') {
      status = 'mid';
      label = 'Late System Injection';
      summary = `A late system block changed at Block #${breakIdx}, keeping ${cachedPct}% of your prefix cached.`;
    }

    return {
      status,
      label,
      summary,
      fixes: buildFixAdvice(status, breakIdx, currBlock.role, diff, prev, curr),
      cachedPct,
      reusableTokens,
      totalTokens: currTotalTokens,
      matchedBlocks: breakIdx,
      totalBlocks: curr.length,
      breakIdx,
      breakRole: currBlock.role,
      prevRole: prevBlock.role,
      diff,
    };
  }

  // === Tap-to-Fix Smart Source Router ===
  function openPromptManagerDrawer(targetPrompt = null) {
    closePopover();
    const drawerContent = document.querySelector('#left-nav-panel, #ai-config-button .drawer-content');
    const isClosed = !drawerContent || drawerContent.classList.contains('closedDrawer') || getComputedStyle(drawerContent).display === 'none';
    if (isClosed) {
      clickFirst(['#ai-config-button .drawer-icon', '#leftNavDrawerIcon', '#ai-config-button']);
    }

    if (!targetPrompt) {
      notify('Opened Prompt Manager settings.', 'Tap-to-Fix', 'info');
      return;
    }

    setTimeout(() => {
      const listItems = Array.from(document.querySelectorAll('#completion_prompt_manager_list li.completion_prompt_manager_prompt'));
      let matchLi = null;

      if (targetPrompt.identifier) {
        matchLi = listItems.find(li => li.getAttribute('data-pm-identifier') === targetPrompt.identifier);
      }
      if (!matchLi && targetPrompt.name) {
        const want = targetPrompt.name.trim().toLowerCase();
        matchLi = listItems.find(li => {
          const nameEl = li.querySelector('.completion_prompt_manager_prompt_name a, .completion_prompt_manager_prompt_name');
          return (nameEl?.textContent || '').trim().toLowerCase() === want;
        });
      }

      if (matchLi) {
        matchLi.scrollIntoView({ behavior: 'smooth', block: 'center' });
        matchLi.classList.add('td-find-flash');
        setTimeout(() => matchLi.classList.remove('td-find-flash'), 1800);
        const editBtn = matchLi.querySelector('.prompt-manager-edit-action');
        if (editBtn) editBtn.click();
        notify(`Opened Prompt: ${targetPrompt.name || targetPrompt.identifier}`, 'Tap-to-Fix', 'success');
      } else {
        notify('Opened Prompt Manager (scroll to locate block).', 'Tap-to-Fix', 'info');
      }
    }, 180);
  }

  function findMatchingPresetPrompt(blockContent) {
    const ctx = getCtx();
    const prompts = ctx.chatCompletionSettings?.prompts;
    if (!Array.isArray(prompts) || !blockContent) return null;

    const normBlock = blockContent.replace(/\s+/g, ' ').trim().toLowerCase();
    if (normBlock.length < 8) return null;

    for (const p of prompts) {
      const raw = String(p?.content || '').trim();
      if (raw.length < 10) continue;

      const staticParts = raw
        .split(/\{\{[^}]+\}\}/g)
        .map(s => s.replace(/\s+/g, ' ').trim().toLowerCase())
        .filter(s => s.length >= 18);

      if (staticParts.some(part => normBlock.includes(part.slice(0, 64)))) {
        return p;
      }

      const normPrompt = raw.replace(/\s+/g, ' ').trim().toLowerCase();
      if (normPrompt.length >= 18 && normPrompt.includes(normBlock.slice(0, 64))) {
        return p;
      }
    }
    return null;
  }

  async function jumpToBlockSource(block, status = null) {
    if (!block) return;
    const ctx = getCtx();
    const content = String(block.content || '').trim();

    if (status === 'rolling') {
      togglePopover('summary');
      notify('Rolling cutoff — use Auto-Hide / Chat Summary or raise Context Size.', 'Tap-to-Fix', 'info');
      return;
    }

    if (content.includes('[Story Summary so far]')) {
      togglePopover('summary');
      notify('Opened Chat Summary.', 'Tap-to-Fix', 'success');
      return;
    }

    const an = String(ctx.chatMetadata?.note_prompt || '').trim();
    if (an.length >= 6) {
      const normAn = an.replace(/\s+/g, ' ').toLowerCase();
      const normBlock = content.replace(/\s+/g, ' ').toLowerCase();
      if (normBlock.includes(normAn.slice(0, 48)) || normAn.includes(normBlock.slice(0, 48))) {
        closePopover();
        clickFirst(['#option_toggle_AN', '#authors_note_button']);
        notify("Opened Author's Note.", 'Tap-to-Fix', 'success');
        return;
      }
    }

    if (block.role === 'user' || block.role === 'assistant') {
      const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
      const normBlock = content.replace(/\s+/g, ' ').toLowerCase();
      const probe = normBlock.slice(0, 72);

      for (let i = chat.length - 1; i >= 0; i--) {
        const m = chat[i];
        if (!m || m.is_system) continue;
        const mesNorm = String(m.mes || '').replace(/\s+/g, ' ').trim().toLowerCase();
        if (!mesNorm) continue;
        if (mesNorm === normBlock || (probe.length >= 16 && mesNorm.includes(probe)) || (mesNorm.length >= 16 && normBlock.includes(mesNorm.slice(0, 72)))) {
          closePopover();
          await jumpToMessage(i);
          notify(`Jumped to chat message #${i}.`, 'Tap-to-Fix', 'success');
          return;
        }
      }
    }

    const matchedPrompt = findMatchingPresetPrompt(content);
    if (matchedPrompt) {
      openPromptManagerDrawer(matchedPrompt);
      return;
    }

    if (block.role === 'system' && block.index <= 1) {
      openPromptManagerDrawer(null);
      return;
    }

    if (block.role === 'system') {
      togglePopover('worldinfo');
      notify('Opened Quick Lore (exact source may be squashed or a macro).', 'Tap-to-Fix', 'info');
      return;
    }

    openPromptManagerDrawer(null);
  }

  function getSimBaseBlocks() {
    if (cacheState.currPrompt && cacheState.currPrompt.length) {
      return cacheState.currPrompt;
    }
    const chat = getCtx().chat || [];
    const blocks = [{ index: 0, role: 'system', content: 'System + Card', tokens: 1200 }];
    chat.forEach((m, i) => {
      if (m?.is_system) return;
      blocks.push({
        index: i + 1,
        role: m?.is_user ? 'user' : 'assistant',
        content: String(m?.mes || ''),
        tokens: Math.max(12, estimateTokens(m?.mes || '')),
      });
    });
    return blocks;
  }

  function runCacheSimulation(scenario, extraTokens = 350) {
    const blocks = getSimBaseBlocks();
    const maxCtx = Math.max(1024, getActiveMaxContext());
    const total = blocks.reduce((s, b) => s + b.tokens, 0);
    const add = Math.max(50, Number(extraTokens) || 350);

    const avgTurnTokens = Math.max(220, Math.round((total / Math.max(1, blocks.length)) * 2));
    const remainingTokens = Math.max(0, maxCtx - total);
    const turnsUntilCutoff = Math.floor(remainingTokens / avgTurnTokens);

    let reused = total;
    let newTotal = total + add;
    let note = '';
    let level = 'healthy';

    if (scenario === 'next_turn') {
      if (total + add > maxCtx) {
        reused = blocks[0]?.role === 'system' ? blocks[0].tokens : 0;
        newTotal = maxCtx;
        level = 'rolling';
        note = 'Next turn will cross your Context Size and trigger a rolling cutoff—oldest messages will drop off and break chat cache.';
      } else {
        reused = total;
        newTotal = total + add;
        level = 'healthy';
        note = `Clean append. ~${turnsUntilCutoff} turn(s) remaining before rolling cutoff hits ${formatTokens(maxCtx)}.`;
      }
    } else if (scenario === 'inject_top') {
      reused = Math.min(blocks[0]?.tokens || 0, Math.round(total * 0.12));
      newTotal = total + add;
      level = 'early';
      note = 'Inserting/changing a lorebook or summary near the top invalidates almost the entire chat history below it.';
    } else if (scenario === 'inject_depth4') {
      const cut = Math.max(1, blocks.length - 4);
      reused = blocks.slice(0, cut).reduce((s, b) => s + b.tokens, 0);
      newTotal = total + add;
      level = reused / Math.max(1, newTotal) >= 0.7 ? 'healthy' : 'mid';
      note = 'Depth 4 preserves most of your chat history while keeping instructions close to the latest turn.';
    } else if (scenario === 'inject_depth1') {
      const cut = Math.max(1, blocks.length - 1);
      reused = blocks.slice(0, cut).reduce((s, b) => s + b.tokens, 0);
      newTotal = total + add;
      level = 'healthy';
      note = 'Depth 1 is the most cache-friendly spot for Author’s Note, OOC, and volatile lorebooks.';
    } else if (scenario === 'edit_mid') {
      const mid = Math.floor(blocks.length / 2);
      reused = blocks.slice(0, mid).reduce((s, b) => s + b.tokens, 0);
      newTotal = total;
      level = 'mid';
      note = `Editing around message #${mid} invalidates the second half of the chat for one turn.`;
    }

    const hitPct = Math.min(100, Math.max(0, Math.round((reused / Math.max(1, newTotal)) * 100)));
    const reprocessed = Math.max(0, newTotal - reused);

    return { hitPct, reused, reprocessed, newTotal, turnsUntilCutoff, level, note };
  }

  function getTtlStatus() {
    const TTL_MS = 5 * 60 * 1000;
    if (!cacheState.lastActivityAt) {
      return { active: false, text: 'Idle (no prompt sent yet)', cold: true };
    }
    const elapsed = Date.now() - cacheState.lastActivityAt;
    const left = TTL_MS - elapsed;
    if (left <= 0) {
      return { active: false, text: 'Likely expired (>5m idle)', cold: true };
    }
    const mins = Math.floor(left / 60000);
    const secs = Math.floor((left % 60000) / 1000);
    return {
      active: true,
      text: `Warm (~${mins}:${String(secs).padStart(2, '0')} left)`,
      cold: left < 45000,
    };
  }

  async function warmPromptCache(btnEl) {
    const ctx = getCtx();
    if (!ctx.chat || !ctx.chat.length) {
      notify('Open a chat with at least one message first.', 'Cache Warmer', 'warning');
      return;
    }

    const prevText = btnEl?.textContent || '🔥 Warm (1 tok)';
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = 'Warming...';
    }

    try {
      if (typeof ctx.generateQuietPrompt === 'function') {
        try {
          await ctx.generateQuietPrompt({
            quietPrompt: '.',
            quietToLoud: false,
            skipWIAN: false,
            responseLength: 1,
          });
        } catch {
          await ctx.generateQuietPrompt('.', false, false);
        }
        cacheState.lastActivityAt = Date.now();
        notify('Prompt prefix warmed (1-token ping complete).', 'Cache Warmer', 'success');
      } else {
        throw new Error('Quiet generation API unavailable in this ST version.');
      }
    } catch (err) {
      notify(err?.message || 'Cache warm failed.', 'Cache Warmer', 'error');
    } finally {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = prevText;
      }
      if (activePopover === 'cache') renderCachePopover();
    }
  }

  function extractProviderCacheUsage() {
    const chat = getCtx().chat || [];
    for (let i = chat.length - 1; i >= 0; i--) {
      const extra = chat[i]?.extra;
      if (!extra || chat[i].is_user) continue;
      const usage = extra.token_usage || extra.usage || extra.api_usage || extra;
      const cached =
        usage?.prompt_tokens_details?.cached_tokens ??
        usage?.cached_tokens ??
        usage?.cache_read_input_tokens ??
        null;
      const created = usage?.cache_creation_input_tokens ?? null;
      const promptTokens = usage?.prompt_tokens ?? usage?.input_tokens ?? null;

      if (cached !== null || created !== null) {
        return {
          cached: Number(cached || 0),
          created: created !== null ? Number(created) : null,
          promptTokens: promptTokens !== null ? Number(promptTokens) : null,
        };
      }
      break;
    }
    return null;
  }

  function renderContextBar() {
    const bar = document.getElementById('td-ctx-bar');
    if (!bar) return;

    const cfg = getConfig();
    if (!cfg.contextBarEnabled) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');

    const max = Math.max(1, getActiveMaxContext());
    ctxState.maxTokens = max;
    const used = Math.max(0, ctxState.usedTokens);
    const pct = Math.min(100, Math.round((used / max) * 100));

    const fill = bar.querySelector('.td-ctx-fill');
    const text = bar.querySelector('.td-ctx-text');
    const badge = bar.querySelector('.td-ctx-cache-pill');

    fill.style.width = `${pct}%`;
    fill.classList.remove('warn', 'danger');
    if (pct >= 90) fill.classList.add('danger');
    else if (pct >= 75) fill.classList.add('warn');

    const prefix = ctxState.isExact ? '' : '~';
    text.textContent = `${prefix}${formatTokens(used)} / ${formatTokens(max)} (${pct}%)`;

    if (cacheState.analysis && cacheState.analysis.cachedPct !== null) {
      const a = cacheState.analysis;
      badge.textContent = `Cache ${a.cachedPct}%`;
      badge.className = `td-ctx-cache-pill ${a.status}`;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  }

  async function refreshChatTokenEstimate() {
    const ctx = getCtx();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    const max = getActiveMaxContext();
    ctxState.maxTokens = max;

    if (!chat.length) {
      ctxState.usedTokens = 0;
      ctxState.isExact = false;
      renderContextBar();
      return;
    }

    const joined = chat
      .filter(m => m && !m.is_system)
      .map(m => m.mes || '')
      .join('\n');
    const tokens = await countTokensSafe(joined);
    ctxState.usedTokens = Math.min(tokens, max);
    ctxState.isExact = false;
    renderContextBar();
  }

  async function handlePromptReady(eventData) {
    const rawChat = eventData?.chat;
    if (!Array.isArray(rawChat) || !rawChat.length) return;

    const snapshot = normalizePromptMessages(rawChat);
    const joined = snapshot.map(b => b.content).join('\n');
    const exactTokens = await countTokensSafe(joined);

    cacheState.prevPrompt = cacheState.currPrompt;
    cacheState.currPrompt = snapshot;
    cacheState.analysis = analyzePromptCache(cacheState.prevPrompt, cacheState.currPrompt);
    cacheState.capturedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    cacheState.lastActivityAt = Date.now();

    ctxState.usedTokens = exactTokens;
    ctxState.maxTokens = getActiveMaxContext();
    ctxState.isExact = true;

    renderContextBar();
    if (activePopover === 'cache') renderCachePopover();
  }

  function resetCacheSession() {
    cacheState = {
      prevPrompt: null,
      currPrompt: null,
      analysis: null,
      providerUsage: null,
      capturedAt: null,
      lastActivityAt: null,
    };
    refreshChatTokenEstimate();
    if (activePopover === 'cache') renderCachePopover();
  }

  // === Auto-Hide Context Guard (Batch Cut + Optional Summarize) ===
  function getVisibleChatIndices() {
    const chat = Array.isArray(getCtx().chat) ? getCtx().chat : [];
    const indices = [];
    for (let i = 0; i < chat.length; i++) {
      if (chat[i] && !chat[i].is_system) indices.push(i);
    }
    return indices;
  }

  async function hideMessageIndices(indices) {
    if (!indices.length) return;
    const first = indices[0];
    const last = indices[indices.length - 1];
    const cmd = first === last ? `/hide ${first}` : `/hide ${first}-${last}`;
    const ok = await runSlash(cmd);

    if (!ok) {
      const ctx = getCtx();
      const chat = ctx.chat || [];
      for (const idx of indices) {
        if (chat[idx]) chat[idx].is_system = true;
        const mesEl = document.querySelector(`#chat .mes[mesid="${idx}"]`);
        if (mesEl) mesEl.setAttribute('is_system', 'true');
      }
      await ctx.saveChat?.();
    }
  }

  async function unhideAllMessages() {
    const ctx = getCtx();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    if (!chat.length) {
      notify('Chat is empty.', 'Auto-Hide', 'warning');
      return;
    }

    const ok = await runSlash(`/unhide 0-${chat.length - 1}`);
    if (!ok) {
      chat.forEach((m, idx) => {
        if (m && m.is_system) {
          m.is_system = false;
          const mesEl = document.querySelector(`#chat .mes[mesid="${idx}"]`);
          if (mesEl) mesEl.setAttribute('is_system', 'false');
        }
      });
      await ctx.saveChat?.();
    }

    await refreshChatTokenEstimate();
    notify('All messages are now visible in context again.', 'Auto-Hide', 'info');
    if (activePopover === 'summary') renderSummaryPopover();
  }

  async function callSummaryLLM(promptText, { responseTokens = 0, useClassic = false, skipWIAN = false, profileId = '' } = {}) {
    const ctx = getCtx();
    const maxTok = Math.max(0, Number(responseTokens || 0));

    // 1. Dedicated Connection Manager Profile (cheaper/faster model without switching main chat)
    if (profileId && ctx.ConnectionManagerRequestService && typeof ctx.ConnectionManagerRequestService.sendRequest === 'function') {
      const messages = [{ role: 'user', content: promptText }];
      const res = await ctx.ConnectionManagerRequestService.sendRequest(
        profileId,
        messages,
        maxTok > 0 ? maxTok : undefined,
        { extractData: true, includePreset: false, includeInstruct: false }
      );
      const out = typeof res === 'string' ? res : res?.content ?? res?.text ?? res?.choices?.[0]?.message?.content ?? '';
      return String(out || '').trim();
    }

    // 2. Classic quiet mode (uses current chat context, optionally skipping WI/AN)
    if (useClassic && typeof ctx.generateQuietPrompt === 'function') {
      try {
        const out = await ctx.generateQuietPrompt({
          quietPrompt: promptText,
          quietToLoud: false,
          skipWIAN: Boolean(skipWIAN),
          responseLength: maxTok > 0 ? maxTok : undefined,
        });
        return String(out || '').trim();
      } catch {
        const out = await ctx.generateQuietPrompt(promptText, false, Boolean(skipWIAN));
        return String(out || '').trim();
      }
    }

    // 3. Raw mode (clean prompt, no bloated chat/WI overhead)
    if (typeof ctx.generateRaw === 'function') {
      const opts = { prompt: promptText };
      if (maxTok > 0) opts.responseLength = maxTok;
      const out = await ctx.generateRaw(opts);
      return String(typeof out === 'string' ? out : out?.text || '').trim();
    }

    if (typeof ctx.generateQuietPrompt === 'function') {
      const out = await ctx.generateQuietPrompt(promptText, false, Boolean(skipWIAN));
      return String(out || '').trim();
    }

    throw new Error('No generation API available in this ST version.');
  }

  function applyWordsMacro(instruction, targetWords) {
    const w = Math.max(0, Number(targetWords || 0));
    let out = String(instruction || DEFAULT_SUM_INSTRUCTION);
    if (/\{\{\s*words\s*\}\}/i.test(out)) {
      return out.replace(/\{\{\s*words\s*\}\}/gi, w > 0 ? String(w) : 'concise');
    }
    if (w > 0) {
      out += `\nLimit the summary to ${w} words or less.`;
    }
    return out;
  }

  async function generateSummaryForIndices(indices, instructionOverride = null) {
    const ctx = getCtx();
    const cfg = getConfig();
    const chat = ctx.chat || [];

    let usedIndices = [...indices];
    const maxMsgs = Math.max(0, Number(cfg.summaryMaxMessages || 0));
    if (maxMsgs > 0 && usedIndices.length > maxMsgs) {
      usedIndices = usedIndices.slice(-maxMsgs);
    }

    const transcript = usedIndices
      .map(idx => {
        const m = chat[idx];
        return `[#${idx + 1}] ${m?.name || (m?.is_user ? 'User' : 'Character')}: ${(m?.mes || '').trim()}`;
      })
      .join('\n\n');

    const firstNum = usedIndices[0] + 1;
    const lastNum = usedIndices[usedIndices.length - 1] + 1;
    const finalInstruction = applyWordsMacro(instructionOverride || cfg.summaryInstruction, cfg.summaryTargetWords);
    const prompt = `${finalInstruction}\n\n---\nEXCERPT (Messages #${firstNum} to #${lastNum}):\n${transcript}`;

    const result = await callSummaryLLM(prompt, {
      responseTokens: cfg.summaryResponseTokens,
      useClassic: cfg.summaryPromptBuilder === 'classic',
      skipWIAN: cfg.summaryNoWIAN,
      profileId: cfg.summaryConnectionProfile,
    });

    if (!result) throw new Error('Model returned an empty summary.');
    return result;
  }

  // === Memory Lorebook Builder (Template by @yhul on Discord) ===
  let loreBuilderRunning = false;
  let lastLoreChangelog = '';

  function repairJsonString(str) {
    // 1. Escape literal newlines/tabs inside double-quoted JSON strings
    let out = '';
    let inStr = false;
    let escaped = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (inStr) {
        if (escaped) {
          out += ch;
          escaped = false;
        } else if (ch === '\\') {
          out += ch;
          escaped = true;
        } else if (ch === '"') {
          out += ch;
          inStr = false;
        } else if (ch === '\n') {
          out += '\\n';
        } else if (ch === '\r') {
          // skip CR
        } else if (ch === '\t') {
          out += '\\t';
        } else {
          out += ch;
        }
      } else {
        if (ch === '"') inStr = true;
        out += ch;
      }
    }
    // 2. Remove trailing commas before } or ]
    out = out.replace(/,\s*([}\]])/g, '$1');
    return out;
  }

  function extractBalancedJson(str) {
    const start = str.indexOf('{');
    if (start === -1) return null;
    let depth = 0;
    let inStr = false;
    let escaped = false;
    for (let i = start; i < str.length; i++) {
      const ch = str[i];
      if (inStr) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === '"') inStr = false;
      } else {
        if (ch === '"') inStr = true;
        else if (ch === '{') depth++;
        else if (ch === '}') {
          depth--;
          if (depth === 0) {
            return {
              jsonStr: str.slice(start, i + 1),
              trailing: str.slice(i + 1).trim(),
            };
          }
        }
      }
    }
    return null;
  }

  function extractJsonAndNote(rawText) {
    // Strip <think>...</think> reasoning blocks if present
    let cleaned = String(rawText || '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .trim();

    let jsonStr = '';
    let note = '';

    const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch) {
      jsonStr = fenceMatch[1].trim();
      note = cleaned.slice(fenceMatch.index + fenceMatch[0].length).trim();
    } else {
      const balanced = extractBalancedJson(cleaned);
      if (balanced) {
        jsonStr = balanced.jsonStr;
        note = balanced.trailing;
      }
    }

    if (!jsonStr) {
      throw new Error('Model response was cut off or did not contain a complete JSON object. Try increasing API Response tokens in Summary Settings.');
    }

    let parsed = null;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      // Retry after repairing unescaped newlines / trailing commas
      const repaired = repairJsonString(jsonStr);
      parsed = JSON.parse(repaired);
    }

    if (!parsed || typeof parsed !== 'object' || !parsed.entries) {
      throw new Error('JSON is missing the required "entries" field.');
    }
    return { data: parsed, note: note || parsed.note || '' };
  }

  function expandCompactToYhulBook(compactEntries, templateObj) {
    const tplEntries = templateObj?.entries || YHUL_LOREBOOK_TEMPLATE.entries;
    const nowTpl = tplEntries['0'] || YHUL_LOREBOOK_TEMPLATE.entries['0'];
    const keyedTpl = tplEntries['1'] || YHUL_LOREBOOK_TEMPLATE.entries['1'];

    const outEntries = {};
    let uid = 0;

    for (const item of compactEntries) {
      if (!item || typeof item !== 'object') continue;
      const type = String(item.type || '').toLowerCase();
      const isNow = type === 'now' || (uid === 0 && (!Array.isArray(item.key) || item.key.length === 0));
      const base = JSON.parse(JSON.stringify(isNow ? nowTpl : keyedTpl));

      base.uid = uid;
      base.displayIndex = uid;
      base.comment = String(item.comment || (isNow ? '★ NOW — always on (blue)' : `Entry ${uid}`));
      base.content = String(item.content || '');
      base.key = isNow ? [] : (Array.isArray(item.key) ? item.key.map(k => String(k).trim()).filter(Boolean) : []);
      base.disable = Boolean(item.disable);

      if (isNow) {
        base.constant = true;
        base.depth = 2;
        base.order = 100;
        base.sticky = 0;
        base.scanDepth = null;
        base.matchWholeWords = null;
      } else {
        base.constant = false;
        base.position = 4;
        base.depth = 4;
        base.order = 50;
        base.sticky = 5;
        base.scanDepth = 3;
        base.matchWholeWords = true;
      }

      outEntries[String(uid)] = base;
      uid++;
    }

    // Append disabled COPY ME x3 and READ ME from template
    const staticIds = ['2', '4', '6', '7'];
    for (const sid of staticIds) {
      const stEntry = tplEntries[sid] || YHUL_LOREBOOK_TEMPLATE.entries[sid];
      if (!stEntry) continue;
      const copy = JSON.parse(JSON.stringify(stEntry));
      copy.uid = uid;
      copy.displayIndex = uid;
      copy.disable = true;
      outEntries[String(uid)] = copy;
      uid++;
    }

    return { entries: outEntries };
  }

  function compactExistingBookForPrompt(bookObj) {
    if (!bookObj || !bookObj.entries) return [];
    return Object.values(bookObj.entries)
      .filter(e => e && !/COPY ME|READ ME FIRST/i.test(String(e.comment || '')))
      .map(e => ({
        type: e.constant ? 'now' : 'entry',
        comment: e.comment || '',
        key: Array.isArray(e.key) ? e.key : [],
        content: e.content || '',
        disable: Boolean(e.disable),
      }));
  }

  async function buildOrUpdateMemoryLorebook({ btnEl = null, silent = false } = {}) {
    if (loreBuilderRunning) return;
    const ctx = getCtx();
    const cfg = getConfig();
    const st = getChatSummaryState();
    const summaryText = (st.text || '').trim();

    if (!summaryText) {
      if (!silent) notify('Generate or paste a Saved Summary first.', 'Memory Lorebook', 'warning');
      return;
    }

    let templateObj = YHUL_LOREBOOK_TEMPLATE;
    const useCustomFull = cfg.loreBuilderTemplateMode === 'custom' && cfg.loreBuilderCustomTemplate.trim();
    if (useCustomFull) {
      try {
        const parsedTpl = JSON.parse(cfg.loreBuilderCustomTemplate);
        if (parsedTpl && parsedTpl.entries) templateObj = parsedTpl;
      } catch {
        notify('Custom template JSON is invalid — falling back to @yhul v2 template.', 'Memory Lorebook', 'warning');
      }
    }

    const charObj = ctx.characters?.[ctx.characterId];
    const botName = charObj?.name || ctx.name2 || 'Character';
    const personaName = ctx.name1 || 'User';
    const safeBot = botName.replace(/[^a-zA-Z0-9 _-]/g, '').trim() || 'Chat';

    let targetBook = cfg.loreBuilderTarget;
    if (!targetBook || targetBook === '__auto__') {
      targetBook = ctx.chatMetadata?.td_memory_book || `Memory - ${safeBot}`;
    }

    let existingBook = null;
    try {
      const loaded = await loadBookData(targetBook);
      if (loaded && loaded.entries && Object.keys(loaded.entries).length > 0) {
        existingBook = loaded;
      }
    } catch {
      existingBook = null;
    }

    const wi = await getWorldInfoModule();
    const charBook = charObj?.data?.extensions?.world || '';
    const activeAvatar = ctx.userAvatar || '';
    const personaBook = ctx.powerUserSettings?.persona_descriptions?.[activeAvatar]?.lorebook || '';
    const globalBooks = Array.isArray(wi.selected_world_info) ? wi.selected_world_info : [];
    const otherBooks = [...new Set([charBook, personaBook, ...globalBooks].filter(b => b && b !== targetBook))];

    // Use compact JSON output format so the model never truncates or breaks on 35+ boilerplate ST fields
    const compactPrompt = [
      `You are filling in a SillyTavern chat-memory lorebook (SIMPLE Chat Lorebook v2 by @yhul) from a roleplay summary.`,
      `Output ONLY one valid JSON object in this exact compact schema (TypeDeck will auto-fill all SillyTavern technical fields and COPY ME / READ ME entries):`,
      `{"entries":[{"type":"now","comment":"★ NOW — always on (blue)","key":[],"content":"...","disable":false},{"type":"chapter","comment":"Chapter 1 — ...","key":["..."],"content":"...","disable":false},{"type":"person","comment":"Person — ...","key":["..."],"content":"...","disable":false},{"type":"place","comment":"Place — ...","key":["..."],"content":"...","disable":false}],"note":"brief changelog"}`,
      ``,
      `NAMES: Bot character = ${botName}. Persona = ${personaName}. Other running lorebooks = ${otherBooks.length ? otherBooks.join(', ') : 'none'}.`,
      ``,
      `STRICT RULES:`,
      `- Escape all double quotes inside strings as \\" and use \\n for line breaks. No trailing commas.`,
      `- Entry order: NOW -> Chapters (oldest first) -> Persons (bot first) -> Places -> disabled old versions.`,
      `- Use full proper names in every line, never pronouns alone. Third person, past tense for events, present tense for state. Never invent dates/times.`,
      `- NOW (~350 tokens max, overwrite completely on update): ━━ RIGHT NOW ━━ (Condition, Not saying) + ━━ STILL OPEN (background threads: they can wait, drift, or go dormant; never force them into a scene) ━━ (2-3 threads max) + closing line "Everything above is background context. Characters don't need to act on, mention, or resolve any of it in a given reply."`,
      `- CHAPTER (~150-250 tokens): WHAT HAPPENED (4-8 numbered beats) + WHAT IT CHANGED (1-2 lines).`,
      `- PERSON: Feels about ${personaName} / Between them / Hasn't said (background) / Now knows / Still doesn't know / Owes / is owed / Right now. End major characters with "Don't retcon what has happened between them. Feelings can still warm, cool, or stall naturally from here."`,
      `- PLACE: Looks and feels like / Usually here / Rules / Changed.`,
      `- KEYWORDS: Never use ${botName} or ${personaName} as keys, no words under 4 letters, no generic words (office, door, car, phone, heat, bed, house).`,
      ``,
      `=== SUMMARY ===`,
      summaryText,
      existingBook
        ? `\n=== EXISTING ENTRIES (UPDATE & MERGE THESE) ===\n${JSON.stringify(compactExistingBookForPrompt(existingBook))}`
        : `\n=== EXISTING ENTRIES ===\nNone (create fresh).`,
    ].join('\n');

    loreBuilderRunning = true;
    const prevText = btnEl?.textContent || '';
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = existingBook ? 'Updating Lorebook...' : 'Building Lorebook...';
    }

    try {
      notify(`${existingBook ? 'Updating' : 'Creating'} "${targetBook}"...`, 'Memory Lorebook', 'info');
      const rawOut = await callSummaryLLM(compactPrompt, {
        responseTokens: Math.max(4096, Number(cfg.summaryResponseTokens || 0)),
        useClassic: false,
        skipWIAN: true,
        profileId: cfg.summaryConnectionProfile,
      });

      const { data, note } = extractJsonAndNote(rawOut);
      const finalBook = Array.isArray(data.entries)
        ? expandCompactToYhulBook(data.entries, templateObj)
        : data;

      await saveBookData(targetBook, finalBook);

      if (typeof wi.updateWorldInfoList === 'function') {
        await wi.updateWorldInfoList();
      }

      if (ctx.chatMetadata) {
        ctx.chatMetadata.world_info = targetBook;
        ctx.chatMetadata.td_memory_book = targetBook;
        await ctx.saveMetadata?.();
      }

      lastLoreChangelog = note || `Saved ${Object.keys(finalBook.entries).length} entries to "${targetBook}" and attached to this chat.`;

      if (cfg.loreBuilderClearSummary) {
        await saveChatSummaryState({ prevText: st.text || '', text: '' });
      }

      notify(`Lorebook "${targetBook}" saved & attached to this chat!`, 'Memory Lorebook', 'success');
    } catch (err) {
      notify(err?.message || 'Failed to build Memory Lorebook.', 'Memory Lorebook Error', 'error');
    } finally {
      loreBuilderRunning = false;
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = prevText;
      }
      if (activePopover === 'summary') renderSummaryPopover();
    }
  }

  async function runBatchHide({ summarize = null, silentIfNone = false, btnEl = null } = {}) {
    if (autoHideRunning) return;
    const cfg = getConfig();
    const shouldSum = summarize === null ? Boolean(cfg.autoHideSummarize) : Boolean(summarize);
    const keepLast = Math.max(2, Number(cfg.autoHideKeepLast || 10));

    const visible = getVisibleChatIndices();
    if (visible.length <= keepLast) {
      if (!silentIfNone) {
        notify(`Only ${visible.length} visible message(s) — keeping last ${keepLast}, nothing to hide.`, 'Auto-Hide', 'info');
      }
      return;
    }

    const batch = visible.slice(0, visible.length - keepLast);
    const firstNum = batch[0] + 1;
    const lastNum = batch[batch.length - 1] + 1;

    autoHideRunning = true;
    const prevText = btnEl?.textContent || '';
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = shouldSum ? 'Summarizing & Hiding...' : 'Hiding...';
    }

    try {
      if (shouldSum) {
        notify(`Summarizing #${firstNum}–#${lastNum} before hiding...`, 'Auto-Hide', 'info');
        const result = await generateSummaryForIndices(batch);
        const st = getChatSummaryState();
        const header = `[Messages #${firstNum}–#${lastNum}]`;
        const prev = (st.text || '').trim();
        const combined = prev ? `${prev}\n\n${header}\n${result}` : `${header}\n${result}`;
        await saveChatSummaryState({
          prevText: st.text || '',
          text: combined,
          lastIdx: Math.max(st.lastIdx ?? -1, batch[batch.length - 1]),
        });
      }

      await hideMessageIndices(batch);
      await refreshChatTokenEstimate();

      notify(
        shouldSum
          ? `Summarized & hid #${firstNum}–#${lastNum} (kept last ${keepLast}).`
          : `Hid #${firstNum}–#${lastNum} (kept last ${keepLast}).`,
        'Auto-Hide',
        'success'
      );

      if (shouldSum && cfg.loreBuilderAutoSync) {
        await buildOrUpdateMemoryLorebook({ silent: true });
      }
    } catch (err) {
      notify(err?.message || 'Auto-Hide failed (messages were not hidden).', 'Auto-Hide Error', 'error');
    } finally {
      autoHideRunning = false;
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = prevText;
      }
      if (activePopover === 'summary') renderSummaryPopover();
    }
  }

  function checkAutoHideTrigger() {
    const cfg = getConfig();
    if (!cfg.autoHideEnabled || cfg.summaryPaused || autoHideRunning) return;

    const max = Math.max(1, getActiveMaxContext());
    const pct = Math.round((ctxState.usedTokens / max) * 100);
    const threshold = Math.max(40, Math.min(98, Number(cfg.autoHideThresholdPct || 80)));

    if (pct >= threshold) {
      runBatchHide({ summarize: cfg.autoHideSummarize, silentIfNone: true });
    }
  }

  let autoSumRunning = false;

  function getUnsummarizedWordCount() {
    const ctx = getCtx();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    if (!chat.length) return 0;
    const st = getChatSummaryState();
    const startIdx = Math.max(0, Number(st.lastIdx ?? -1) + 1);
    let words = 0;
    for (let i = startIdx; i < chat.length; i++) {
      const m = chat[i];
      if (!m || m.is_system) continue;
      const t = String(m.mes || '').trim();
      if (t) words += t.split(/\s+/).length;
    }
    return words;
  }

  function shouldTriggerAutoSummary() {
    const cfg = getConfig();
    if (!cfg.autoSummarizeEnabled || cfg.summaryPaused) return false;
    const msgEvery = Number(cfg.summaryRemindEvery || 0);
    const wordEvery = Number(cfg.summaryUpdateEveryWords || 0);
    const msgHit = msgEvery > 0 && getUnsummarizedCount() >= msgEvery;
    const wordHit = wordEvery > 0 && getUnsummarizedWordCount() >= wordEvery;
    return msgHit || wordHit;
  }

  async function runAutoSummarizeStep() {
    if (autoSumRunning || autoHideRunning) return;
    const cfg = getConfig();
    if (!shouldTriggerAutoSummary()) return;

    const ctx = getCtx();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    const total = chat.length;
    if (total === 0) return;

    const st = getChatSummaryState();
    const startIdx = Math.max(0, Number(st.lastIdx ?? -1) + 1);

    const indices = [];
    for (let i = startIdx; i < total; i++) {
      if (chat[i] && !chat[i].is_system) indices.push(i);
    }
    if (!indices.length) return;

    const firstNum = indices[0] + 1;
    const lastNum = indices[indices.length - 1] + 1;

    autoSumRunning = true;
    try {
      notify(`Auto-summarizing #${firstNum}–#${lastNum}...`, 'Auto-Summary', 'info');
      const result = await generateSummaryForIndices(indices);
      const currSt = getChatSummaryState();
      const header = `[Messages #${firstNum}–#${lastNum}]`;
      const prev = (currSt.text || '').trim();
      const combined = prev ? `${prev}\n\n${header}\n${result}` : `${header}\n${result}`;

      await saveChatSummaryState({
        prevText: currSt.text || '',
        text: combined,
        lastIdx: Math.max(Number(currSt.lastIdx ?? -1), indices[indices.length - 1]),
      });
      notify(`Auto-summary saved (#${firstNum}–#${lastNum}).`, 'Auto-Summary', 'success');

      if (cfg.loreBuilderAutoSync) {
        await buildOrUpdateMemoryLorebook({ silent: true });
      }
      if (activePopover === 'summary') renderSummaryPopover();
    } catch (err) {
      notify(err?.message || 'Auto-summary failed.', 'Auto-Summary Error', 'error');
    } finally {
      autoSumRunning = false;
    }
  }

  // === Auto-Close Markdown (Mobile-Safe: "", *, **, ***, (), [], {}, {{}}, ``) ===
  function syncTextarea(el) {
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function countRunLeft(str, pos, ch) {
    let n = 0;
    for (let i = pos - 1; i >= 0 && str[i] === ch; i--) n++;
    return n;
  }

  function countRunRight(str, pos, ch) {
    let n = 0;
    for (let i = pos; i < str.length && str[i] === ch; i++) n++;
    return n;
  }

  function bindAutoclose() {
    if (autocloseBound) return;
    autocloseBound = true;

    document.addEventListener('beforeinput', (e) => {
      if (!getConfig().autocloseEnabled) return;

      const el = e.target;
      if (!el || el.id !== 'send_textarea') return;

      const start = el.selectionStart;
      const end = el.selectionEnd;
      const val = el.value;

      // Backspace inside empty pair (handles *|*, **|**, ***|***, {|}, {{|}}, "|", etc.)
      if (e.inputType === 'deleteContentBackward' && start === end && start > 0) {
        const prev = val[start - 1];
        const next = val[start];
        if (AUTOCLOSE_PAIRS[prev] && AUTOCLOSE_PAIRS[prev] === next) {
          e.preventDefault();
          el.value = val.slice(0, start - 1) + val.slice(start + 1);
          el.setSelectionRange(start - 1, start - 1);
          syncTextarea(el);
        }
        return;
      }

      if (e.inputType !== 'insertText' || !e.data || e.data.length !== 1) return;

      const ch = e.data;
      const prev = val[start - 1] || '';
      const next = val[end] || '';

      // Wrap selected text (supports chaining *, **, *** and {, {{ on selection)
      if (start !== end && AUTOCLOSE_PAIRS[ch]) {
        e.preventDefault();
        const selected = val.slice(start, end);
        const close = AUTOCLOSE_PAIRS[ch];
        el.value = val.slice(0, start) + ch + selected + close + val.slice(end);
        el.setSelectionRange(start + 1, end + 1);
        syncTextarea(el);
        return;
      }

      // Expand * -> ** -> *** (capped at 3)
      if (ch === '*' && prev === '*' && next === '*') {
        const leftStars = countRunLeft(val, start, '*');
        const rightStars = countRunRight(val, end, '*');
        if (leftStars < 3 && rightStars >= leftStars) {
          e.preventDefault();
          el.value = val.slice(0, start) + '**' + val.slice(end);
          el.setSelectionRange(start + 1, start + 1);
          syncTextarea(el);
          return;
        }
      }

      // Expand { -> {{ (capped at 2, for {{user}}, {{char}}, {{macro}})
      if (ch === '{' && prev === '{' && next === '}') {
        const leftBraces = countRunLeft(val, start, '{');
        const rightBraces = countRunRight(val, end, '}');
        if (leftBraces < 2 && rightBraces >= leftBraces) {
          e.preventDefault();
          el.value = val.slice(0, start) + '{}' + val.slice(end);
          el.setSelectionRange(start + 1, start + 1);
          syncTextarea(el);
          return;
        }
      }

      // Skip over existing closing delimiter when typing it
      if (AUTOCLOSE_CLOSERS.has(ch) && next === ch) {
        const isSymmetric = AUTOCLOSE_PAIRS[ch] === ch;
        if (!isSymmetric || ch === '*' || prev !== ch) {
          e.preventDefault();
          el.setSelectionRange(start + 1, start + 1);
          return;
        }
      }

      // Auto-insert matching closer
      if (AUTOCLOSE_PAIRS[ch]) {
        e.preventDefault();
        const close = AUTOCLOSE_PAIRS[ch];
        el.value = val.slice(0, start) + ch + close + val.slice(end);
        el.setSelectionRange(start + 1, start + 1);
        syncTextarea(el);
      }
    });
  }

  // === Per-Chat Auto-Draft Saver (Survives Accidental Mobile Refreshes) ===
  function loadDraftsMap() {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveDraftsMap(map) {
    try {
      const entries = Object.entries(map);
      if (entries.length > MAX_SAVED_DRAFTS) {
        entries.sort((a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0));
        map = Object.fromEntries(entries.slice(0, MAX_SAVED_DRAFTS));
      }
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCurrentDraftKey() {
    const ctx = getCtx();
    const chatId = typeof ctx.getCurrentChatId === 'function' ? ctx.getCurrentChatId() : ctx.chatId;
    if (chatId) return `chat:${chatId}`;
    if (ctx.groupId) return `group:${ctx.groupId}`;
    if (ctx.characterId !== undefined && ctx.characterId !== null) return `char:${ctx.characterId}`;
    return 'global';
  }

  function flushCurrentDraft() {
    if (!getConfig().autoDraftEnabled) return;
    const el = document.getElementById('send_textarea');
    if (!el) return;
    const key = getCurrentDraftKey();
    const map = loadDraftsMap();
    const val = el.value || '';

    if (val.trim()) {
      map[key] = { text: val, updatedAt: Date.now() };
    } else {
      delete map[key];
    }
    saveDraftsMap(map);
  }

  function scheduleDraftSave() {
    if (!getConfig().autoDraftEnabled) return;
    clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(flushCurrentDraft, 250);
  }

  function clearCurrentDraft() {
    clearTimeout(draftSaveTimer);
    const key = getCurrentDraftKey();
    const map = loadDraftsMap();
    if (key in map) {
      delete map[key];
      saveDraftsMap(map);
    }
  }

  function restoreCurrentDraft(showToast = false) {
    if (!getConfig().autoDraftEnabled) return;
    const el = document.getElementById('send_textarea');
    if (!el || el.value.trim()) return;

    const key = getCurrentDraftKey();
    const map = loadDraftsMap();
    const saved = map[key];
    if (saved && typeof saved.text === 'string' && saved.text.trim()) {
      el.value = saved.text;
      syncTextarea(el);
      if (showToast) {
        notify('Restored your unsaved draft.', 'Auto-Draft', 'info');
      }
    }
  }

  function bindAutoDraft() {
    if (autoDraftBound) return;
    autoDraftBound = true;

    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'send_textarea') {
        scheduleDraftSave();
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target && e.target.id === 'send_textarea') {
        flushCurrentDraft();
      }
    });

    window.addEventListener('pagehide', flushCurrentDraft);
    window.addEventListener('beforeunload', flushCurrentDraft);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushCurrentDraft();
    });
  }

  function syncSettingsToggles() {
    const cfg = getConfig();
    document.querySelectorAll('.td-autoclose-cb').forEach(cb => {
      cb.checked = Boolean(cfg.autocloseEnabled);
    });
    document.querySelectorAll('.td-autodraft-cb').forEach(cb => {
      cb.checked = Boolean(cfg.autoDraftEnabled);
    });
    document.querySelectorAll('.td-ctxbar-cb').forEach(cb => {
      cb.checked = Boolean(cfg.contextBarEnabled);
    });
  }

  // === Per-Chat Summary State & Prompt Injection ===
  function getChatSummaryState() {
    const ctx = getCtx();
    if (!ctx.chatMetadata) {
      return { text: '', lastIdx: -1, injectMode: 'top' };
    }
    if (!ctx.chatMetadata.td_summary) {
      ctx.chatMetadata.td_summary = { text: '', lastIdx: -1, injectMode: 'top' };
    }
    return ctx.chatMetadata.td_summary;
  }

  async function saveChatSummaryState(patch) {
    const ctx = getCtx();
    if (!ctx.chatMetadata) return;
    const curr = getChatSummaryState();
    ctx.chatMetadata.td_summary = { ...curr, ...patch };
    await ctx.saveMetadata?.();
    syncSummaryInjection();
    updateSummaryBadge();
  }

  function syncSummaryInjection() {
    const ctx = getCtx();
    if (typeof ctx.setExtensionPrompt !== 'function') return;

    const st = getChatSummaryState();
    const text = (st.text || '').trim();

    if (!text || st.injectMode === 'off') {
      ctx.setExtensionPrompt(SUMMARY_PROMPT_KEY, '', 0, 0);
      return;
    }

    const formatted = `[Story Summary so far]\n${text}`;
    if (st.injectMode === 'in_chat') {
      ctx.setExtensionPrompt(SUMMARY_PROMPT_KEY, formatted, 1, 4);
    } else {
      ctx.setExtensionPrompt(SUMMARY_PROMPT_KEY, formatted, 0, 0);
    }
  }

  function getUnsummarizedCount() {
    const ctx = getCtx();
    const total = (ctx.chat || []).length;
    if (total === 0) return 0;
    const st = getChatSummaryState();
    return Math.max(0, total - 1 - Number(st.lastIdx ?? -1));
  }

  function updateSummaryBadge(shouldToast = false) {
    const cfg = getConfig();
    const threshold = Number(cfg.summaryRemindEvery || 0);
    const count = getUnsummarizedCount();

    const btn = document.querySelector('.td-icon-btn[data-id="summary"]');
    if (btn) {
      let badge = btn.querySelector('.td-dock-badge');
      if (threshold > 0 && count >= threshold) {
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'td-dock-badge';
          btn.appendChild(badge);
        }
        badge.textContent = count > 99 ? '99+' : String(count);
      } else if (badge) {
        badge.remove();
      }
    }

    if (shouldToast && !cfg.summaryPaused) {
      if (shouldTriggerAutoSummary()) {
        runAutoSummarizeStep();
      } else if (threshold > 0 && count > 0 && count % threshold === 0) {
        notify(`${count} messages since last summary. Tap the Summary icon to update.`, 'Summary Reminder', 'info');
      }
    }
  }

  // === Message Navigator Modal ===
  function getNavFilteredMessages() {
    const ctx = getCtx();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    const q = navQuery.trim().toLowerCase();
    const items = [];

    for (let i = 0; i < chat.length; i++) {
      const m = chat[i];
      if (!m || m.is_system) continue;

      const name = m.name || (m.is_user ? 'You' : 'Character');
      const raw = String(m.mes || '');

      if (q) {
        const idMatch = q.startsWith('#') ? String(i) === q.slice(1) : String(i) === q;
        const textMatch = raw.toLowerCase().includes(q) || name.toLowerCase().includes(q);
        if (!idMatch && !textMatch) continue;
      }

      items.push({
        index: i,
        name,
        preview: stripPreview(raw) || '(empty message)',
      });
    }
    return items;
  }

  async function jumpToMessage(index) {
    closeMessageNavigator();
    const jumped = await runSlash(`/chat-jump ${index}`);
    setTimeout(() => {
      const mesEl = document.querySelector(`#chat .mes[mesid="${index}"]`);
      if (mesEl) {
        if (!jumped) mesEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        mesEl.classList.add('td-find-flash');
        setTimeout(() => mesEl.classList.remove('td-find-flash'), 1600);
      }
    }, 140);
  }

  function renderNavigatorList() {
    const backdrop = document.getElementById('td-nav-backdrop');
    if (!backdrop) return;

    const items = getNavFilteredMessages();
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / NAV_PAGE_SIZE));
    navPage = Math.min(Math.max(1, navPage), totalPages);

    const start = (navPage - 1) * NAV_PAGE_SIZE;
    const slice = items.slice(start, start + NAV_PAGE_SIZE);
    const rangeText = total === 0 ? '0 of 0' : `${start + 1}–${start + slice.length} of ${total}`;

    backdrop.querySelector('.td-nav-sub').textContent = rangeText;
    backdrop.querySelector('.td-nav-page').textContent = rangeText;

    const listEl = backdrop.querySelector('.td-nav-list');
    listEl.innerHTML = '';

    if (!slice.length) {
      const empty = document.createElement('div');
      empty.className = 'td-nav-empty';
      empty.textContent = navQuery ? 'No matching messages.' : 'No messages in this chat yet.';
      listEl.appendChild(empty);
    } else {
      const frag = document.createDocumentFragment();
      for (const item of slice) {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'td-nav-item';
        row.innerHTML = `
          <div class="td-nav-meta">
            <span class="td-nav-id">#${item.index}</span>
            <span class="td-nav-name">${escapeHtml(item.name)}</span>
          </div>
          <div class="td-nav-preview">${escapeHtml(item.preview)}</div>
        `;
        row.addEventListener('click', () => jumpToMessage(item.index));
        frag.appendChild(row);
      }
      listEl.appendChild(frag);
    }

    backdrop.querySelector('[data-act="first"]').disabled = navPage <= 1;
    backdrop.querySelector('[data-act="prev"]').disabled = navPage <= 1;
    backdrop.querySelector('[data-act="next"]').disabled = navPage >= totalPages;
    backdrop.querySelector('[data-act="last"]').disabled = navPage >= totalPages;
  }

  function openMessageNavigator() {
    closePopover();
    const backdrop = document.getElementById('td-nav-backdrop');
    if (!backdrop) return;

    navQuery = '';
    const searchEl = backdrop.querySelector('.td-nav-search');
    if (searchEl) searchEl.value = '';

    const total = getNavFilteredMessages().length;
    navPage = Math.max(1, Math.ceil(total / NAV_PAGE_SIZE));

    backdrop.classList.add('open');
    renderNavigatorList();
  }

  function closeMessageNavigator() {
    document.getElementById('td-nav-backdrop')?.classList.remove('open');
  }

  // === Popover & Modal Controllers ===
  function openCustomizeModal() {
    closePopover();
    document.getElementById('td-modal-backdrop')?.classList.add('open');
    renderModalList('');
  }

  function closePopover() {
    activePopover = null;
    clearInterval(ttlTimerHandle);
    const pop = document.getElementById('td-popover');
    if (pop) {
      pop.classList.remove('open');
      pop.innerHTML = '';
    }
    document.querySelectorAll('.td-icon-btn.active').forEach(b => b.classList.remove('active'));
  }

  function togglePopover(type) {
    if (activePopover === type) {
      closePopover();
      return;
    }
    activePopover = type;
    clearInterval(ttlTimerHandle);
    document.querySelectorAll('.td-icon-btn.active').forEach(b => b.classList.remove('active'));
    document.querySelector(`.td-icon-btn[data-id="${type}"]`)?.classList.add('active');

    const pop = document.getElementById('td-popover');
    if (!pop) return;
    pop.classList.add('open');

    if (type === 'character') renderCharacterPopover();
    else if (type === 'persona') renderPersonaPopover();
    else if (type === 'connections') renderConnectionsPopover();
    else if (type === 'worldinfo') renderLorebookPopover();
    else if (type === 'presets') renderPresetPopover();
    else if (type === 'summary') renderSummaryPopover();
    else if (type === 'cache') renderCachePopover();
    else if (type === 'tools') renderToolsPopover();
  }

  // === 1. Quick Character Switcher Popover ===
  function getCharactersList() {
    const ctx = getCtx();
    const chars = Array.isArray(ctx.characters) ? ctx.characters : [];
    const activeId = ctx.characterId !== undefined && ctx.characterId !== null ? String(ctx.characterId) : '';

    return chars.map((ch, idx) => {
      const tags = Array.isArray(ch.tags) ? ch.tags : Array.isArray(ch.data?.tags) ? ch.data.tags : [];
      const creator = ch.creator || ch.data?.creator || '';
      const subtitle = tags.length ? tags.slice(0, 3).join(' · ') : creator || 'Character';
      return {
        chid: idx,
        avatar: ch.avatar || '',
        name: ch.name || 'Unnamed Character',
        subtitle,
        imgUrl: ch.avatar ? `/thumbnail?type=avatar&file=${encodeURIComponent(ch.avatar)}` : '',
        isActive: String(idx) === activeId,
      };
    });
  }

  async function selectCharacter(ch) {
    pushRecent('recentCharacters', ch.avatar || String(ch.chid));
    const ctx = getCtx();
    closePopover();

    if (typeof ctx.selectCharacterById === 'function') {
      await ctx.selectCharacterById(String(ch.chid));
    } else {
      const tile = document.querySelector(`.character_select[chid="${ch.chid}"]`);
      if (tile) tile.click();
    }
    notify(ch.name, 'Character Switched', 'success');
  }

  function renderCharacterPopover() {
    const pop = document.getElementById('td-popover');
    pop.innerHTML = `
      <div class="td-pop-search-wrap">
        <input type="text" class="td-pop-search" id="td-char-search" placeholder="Search characters or tags...">
      </div>
      <div class="td-pop-body" id="td-char-body"></div>
    `;

    const input = document.getElementById('td-char-search');
    const draw = (q = '') => {
      const body = document.getElementById('td-char-body');
      if (!body) return;
      const all = getCharactersList();
      const cfg = getConfig();
      const query = q.trim().toLowerCase();

      const filtered = query
        ? all.filter(c => c.name.toLowerCase().includes(query) || c.subtitle.toLowerCase().includes(query))
        : all;

      if (!filtered.length) {
        body.innerHTML = `<div class="td-pop-empty">No characters found.</div>`;
        return;
      }

      const keyOf = c => c.avatar || String(c.chid);
      const recentSet = new Set(cfg.recentCharacters);
      const recents = !query
        ? cfg.recentCharacters.map(k => filtered.find(c => keyOf(c) === k)).filter(Boolean)
        : [];
      const others = filtered.filter(c => query || !recentSet.has(keyOf(c)));

      const cardHtml = c => `
        <button type="button" class="td-pop-card ${c.isActive ? 'active' : ''}" data-chid="${c.chid}">
          <img class="td-pop-avatar" src="${c.imgUrl}" alt="" onerror="this.style.visibility='hidden'">
          <div class="td-pop-text">
            <div class="td-pop-title">${escapeHtml(c.name)}</div>
            <div class="td-pop-sub">${escapeHtml(c.subtitle)}</div>
          </div>
        </button>
      `;

      let html = '';
      if (recents.length) {
        html += `<div class="td-pop-section"><span>Recently Used</span><span class="td-pop-count">${recents.length}</span></div>`;
        html += recents.map(cardHtml).join('');
      }
      if (others.length) {
        html += `<div class="td-pop-section"><span>All Characters</span><span class="td-pop-count">${others.length}</span></div>`;
        html += others.slice(0, 80).map(cardHtml).join('');
      }
      body.innerHTML = html;

      body.querySelectorAll('.td-pop-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const match = all.find(c => String(c.chid) === btn.dataset.chid);
          if (match) selectCharacter(match);
        });
      });
    };

    input.addEventListener('input', e => draw(e.target.value));
    draw('');
  }

  // === 2. Persona Switcher Popover ===
  function getPersonasList() {
    const ctx = getCtx();
    const pu = ctx.powerUserSettings || {};
    const personas = pu.personas || {};
    const descs = pu.persona_descriptions || {};
    const activeAvatar =
      ctx.userAvatar ||
      document.querySelector('#user_avatar_block .avatar-container.selected')?.getAttribute('data-avatar-id') ||
      '';

    return Object.entries(personas).map(([avatar, name]) => {
      const meta = descs[avatar] || {};
      const subtitle = meta.title || (meta.description ? meta.description.slice(0, 48) : 'Persona');
      return {
        avatar,
        name: name || avatar.replace(/\.[^.]+$/, ''),
        subtitle,
        imgUrl: `/User Avatars/${encodeURIComponent(avatar)}`,
        isActive: avatar === activeAvatar,
      };
    });
  }

  async function selectPersona(p) {
    pushRecent('recentPersonas', p.avatar);
    const tile = document.querySelector(`#user_avatar_block .avatar-container[data-avatar-id="${CSS.escape(p.avatar)}"]`);
    if (tile) {
      tile.click();
      closePopover();
      return;
    }
    await runSlash(`/persona ${p.name}`);
    closePopover();
  }

  function renderPersonaPopover() {
    const pop = document.getElementById('td-popover');
    pop.innerHTML = `
      <div class="td-pop-search-wrap">
        <input type="text" class="td-pop-search" id="td-persona-search" placeholder="Search personas...">
      </div>
      <div class="td-pop-body" id="td-persona-body"></div>
    `;

    const input = document.getElementById('td-persona-search');
    const draw = (q = '') => {
      const body = document.getElementById('td-persona-body');
      if (!body) return;
      const all = getPersonasList();
      const cfg = getConfig();
      const query = q.trim().toLowerCase();

      const filtered = query
        ? all.filter(p => p.name.toLowerCase().includes(query) || p.subtitle.toLowerCase().includes(query))
        : all;

      if (!filtered.length) {
        body.innerHTML = `<div class="td-pop-empty">No personas found.</div>`;
        return;
      }

      const recentSet = new Set(cfg.recentPersonas);
      const recents = !query
        ? cfg.recentPersonas.map(id => filtered.find(p => p.avatar === id)).filter(Boolean)
        : [];
      const others = filtered.filter(p => query || !recentSet.has(p.avatar));

      const cardHtml = p => `
        <button type="button" class="td-pop-card ${p.isActive ? 'active' : ''}" data-avatar="${escapeHtml(p.avatar)}">
          <img class="td-pop-avatar" src="${p.imgUrl}" alt="" onerror="this.style.visibility='hidden'">
          <div class="td-pop-text">
            <div class="td-pop-title">${escapeHtml(p.name)}</div>
            <div class="td-pop-sub">${escapeHtml(p.subtitle)}</div>
          </div>
        </button>
      `;

      let html = '';
      if (recents.length) {
        html += `<div class="td-pop-section"><span>Recently Used</span><span class="td-pop-count">${recents.length}</span></div>`;
        html += recents.map(cardHtml).join('');
      }
      if (others.length) {
        html += `<div class="td-pop-section"><span>All Personas</span><span class="td-pop-count">${others.length}</span></div>`;
        html += others.map(cardHtml).join('');
      }
      body.innerHTML = html;

      body.querySelectorAll('.td-pop-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const match = all.find(p => p.avatar === btn.dataset.avatar);
          if (match) selectPersona(match);
        });
      });
    };

    input.addEventListener('input', e => draw(e.target.value));
    draw('');
  }

  // === 3. Connection Profiles Popover ===
  function findConnectionSelectEl() {
    return (
      document.getElementById('connection_profiles') ||
      document.getElementById('connection_manager_profiles') ||
      document.querySelector('select[name="connection_profiles"]') ||
      document.querySelector('#connection_profiles_block select') ||
      document.querySelector('#connection_manager_block select') ||
      null
    );
  }

  function getConnectionProfiles() {
    const ctx = getCtx();
    const ext = ctx.extensionSettings || {};
    const cm = ext.connectionManager || ext.connection_manager || ext.connectionProfiles || null;
    const sel = findConnectionSelectEl();

    let rawProfiles = [];
    if (Array.isArray(cm?.profiles)) {
      rawProfiles = cm.profiles;
    } else if (cm?.profiles && typeof cm.profiles === 'object') {
      rawProfiles = Object.values(cm.profiles);
    } else if (typeof ctx.ConnectionManagerRequestService?.getProfiles === 'function') {
      try {
        const res = ctx.ConnectionManagerRequestService.getProfiles();
        if (Array.isArray(res)) rawProfiles = res;
      } catch {}
    }

    const selectedId = String(cm?.selectedProfile || sel?.value || '');

    if (rawProfiles.length) {
      return rawProfiles
        .filter(pr => pr && (pr.id || pr.name))
        .map(pr => {
          const id = String(pr.id || pr.name);
          return {
            id,
            name: pr.name || 'Unnamed Profile',
            subtitle: [pr.api || pr.mode, pr.model].filter(Boolean).join(' / ') || 'Connection profile',
            isActive: id === selectedId,
          };
        });
    }

    if (sel) {
      return Array.from(sel.options)
        .filter(o => o.value && !/^<.*>$/.test(o.textContent.trim()))
        .map(o => ({
          id: String(o.value),
          name: o.textContent.trim(),
          subtitle: 'Connection profile',
          isActive: String(o.value) === String(sel.value),
        }));
    }
    return [];
  }

  async function selectConnectionProfile(prof) {
    pushRecent('recentConnections', prof.id);
    const sel = findConnectionSelectEl();
    if (sel && Array.from(sel.options).some(o => String(o.value) === String(prof.id))) {
      sel.value = prof.id;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      await runSlash(`/profile ${prof.name}`);
    }
    closePopover();
    notify(`${prof.name} (${prof.subtitle})`, 'Connection Switched', 'success');
    setTimeout(() => renderContextBar(), 250);
  }

  function renderConnectionsPopover() {
    const pop = document.getElementById('td-popover');
    pop.innerHTML = `
      <div class="td-pop-search-wrap">
        <input type="text" class="td-pop-search" id="td-conn-search" placeholder="Search connections, providers, models...">
      </div>
      <div class="td-pop-body" id="td-conn-body"></div>
    `;

    const input = document.getElementById('td-conn-search');
    const draw = (q = '') => {
      const body = document.getElementById('td-conn-body');
      if (!body) return;
      const all = getConnectionProfiles();
      const cfg = getConfig();
      const query = q.trim().toLowerCase();

      if (!all.length) {
        body.innerHTML = `
          <div class="td-pop-empty">
            No Connection Manager profiles found.<br>
            <span style="font-size:11px;opacity:0.8;">Open <b>API Connections</b> → create a <b>Connection Profile</b> (make sure the built-in <b>Connection Manager</b> extension is enabled).</span><br><br>
            <button type="button" class="td-btn" id="td-open-api-drawer">Open API Connections Panel</button>
          </div>
        `;
        document.getElementById('td-open-api-drawer')?.addEventListener('click', () => {
          closePopover();
          clickFirst(['#sys-settings-button .drawer-icon', '#api_button', '#sys-settings-button']);
        });
        return;
      }

      const filtered = query
        ? all.filter(p => p.name.toLowerCase().includes(query) || p.subtitle.toLowerCase().includes(query))
        : all;

      const recentSet = new Set(cfg.recentConnections);
      const recents = !query
        ? cfg.recentConnections.map(id => filtered.find(p => p.id === id)).filter(Boolean)
        : [];
      const others = filtered.filter(p => query || !recentSet.has(p.id));

      const cardHtml = p => `
        <button type="button" class="td-pop-card ${p.isActive ? 'active' : ''}" data-id="${escapeHtml(p.id)}">
          <div class="td-pop-icon"><i class="fa-solid fa-link"></i></div>
          <div class="td-pop-text">
            <div class="td-pop-title">${escapeHtml(p.name)}</div>
            <div class="td-pop-sub">${escapeHtml(p.subtitle)}</div>
          </div>
        </button>
      `;

      let html = '';
      if (recents.length) {
        html += `<div class="td-pop-section"><span>Recently Used</span><span class="td-pop-count">${recents.length}</span></div>`;
        html += recents.map(cardHtml).join('');
      }
      if (others.length) {
        html += `<div class="td-pop-section"><span>All Profiles</span><span class="td-pop-count">${others.length}</span></div>`;
        html += others.map(cardHtml).join('');
      }
      body.innerHTML = html;

      body.querySelectorAll('.td-pop-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const match = all.find(p => p.id === btn.dataset.id);
          if (match) selectConnectionProfile(match);
        });
      });
    };

    input.addEventListener('input', e => draw(e.target.value));
    draw('');
  }

  // === 4. Quick Lore Popover ===
  async function renderLorebookPopover() {
    const pop = document.getElementById('td-popover');
    const ctx = getCtx();
    const wi = await getWorldInfoModule();

    const wiSelect = document.getElementById('world_info');
    const allBooks = Array.isArray(wi.world_names) && wi.world_names.length
      ? [...wi.world_names]
      : wiSelect
        ? Array.from(wiSelect.options).map(o => o.textContent.trim()).filter(Boolean)
        : [];

    const charObj = ctx.characters?.[ctx.characterId];
    const charName = charObj?.name || ctx.name2 || 'Character';
    const charBook = charObj?.data?.extensions?.world || '';

    const activeAvatar =
      ctx.userAvatar ||
      document.querySelector('#user_avatar_block .avatar-container.selected')?.getAttribute('data-avatar-id') ||
      '';
    const personaName = ctx.name1 || 'User';
    const personaBook = ctx.powerUserSettings?.persona_descriptions?.[activeAvatar]?.lorebook || '';

    const chatBook = ctx.chatMetadata?.world_info || '';

    const globalBooks = Array.isArray(wi.selected_world_info)
      ? [...wi.selected_world_info]
      : wiSelect
        ? Array.from(wiSelect.selectedOptions).map(o => o.textContent.trim()).filter(Boolean)
        : [];

    const buildOpts = selected =>
      `<option value="">— None —</option>` +
      allBooks.map(b => `<option value="${escapeHtml(b)}" ${b === selected ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('');

    const activeUniqueBooks = [...new Set([charBook, personaBook, chatBook, ...globalBooks].filter(Boolean))];

    pop.innerHTML = `
      <div class="td-pop-header">
        <span class="td-pop-heading">Quick Lore</span>
        <button type="button" class="td-btn" id="td-wi-open-native" style="padding:3px 8px;font-size:10.5px;">Full Editor</button>
      </div>
      <div class="td-pop-body" id="td-wi-body">
        <div class="td-field-block" style="flex-shrink:0;">
          <span class="td-field-label">Character: ${escapeHtml(charName)}</span>
          <select class="td-select" id="td-wi-char">${buildOpts(charBook)}</select>
        </div>

        <div class="td-field-block" style="flex-shrink:0;">
          <span class="td-field-label">Persona: ${escapeHtml(personaName)}</span>
          <select class="td-select" id="td-wi-persona">${buildOpts(personaBook)}</select>
        </div>

        <div class="td-field-block" style="flex-shrink:0;">
          <span class="td-field-label">This chat only</span>
          <select class="td-select" id="td-wi-chat">${buildOpts(chatBook)}</select>
        </div>

        <div class="td-acc" id="td-wi-global-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-wi-global-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Global lorebooks</span>
            </span>
            <span class="td-pop-count">${globalBooks.length}</span>
          </button>
          <div class="td-acc-body" id="td-wi-global-list">
            ${
              allBooks.length === 0
                ? `<div class="td-pop-empty">No lorebooks found.</div>`
                : allBooks.map(b => `
                    <div class="td-toggle-row">
                      <span class="td-pop-title" style="font-size:12px;">${escapeHtml(b)}</span>
                      <label class="td-switch">
                        <input type="checkbox" class="td-global-cb" data-book="${escapeHtml(b)}" ${globalBooks.includes(b) ? 'checked' : ''}>
                        <span class="td-slider"></span>
                      </label>
                    </div>
                  `).join('')
            }
          </div>
        </div>

        <div class="td-pop-section" style="margin-top:6px;flex-shrink:0;">
          <span>Entries</span>
          <span class="td-pop-count">${activeUniqueBooks.length} active</span>
        </div>

        <div id="td-wi-entries-wrap" style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
          ${
            activeUniqueBooks.length === 0
              ? `<div class="td-pop-empty">No lorebooks currently attached.</div>`
              : activeUniqueBooks.map(b => `
                  <div class="td-acc td-book-acc" data-book="${escapeHtml(b)}" style="flex-shrink:0;">
                    <button type="button" class="td-acc-head td-book-head">
                      <span class="td-acc-head-left">
                        <span class="td-acc-caret">▶</span>
                        <span class="td-acc-name">${escapeHtml(b)}</span>
                      </span>
                    </button>
                    <div class="td-acc-body td-book-entries"></div>
                  </div>
                `).join('')
          }
        </div>
      </div>
    `;

    document.getElementById('td-wi-open-native').addEventListener('click', () => {
      closePopover();
      clickFirst(['#WI-SP-button .drawer-icon', '#WI-SP-button', '#world_info_button']);
    });

    document.getElementById('td-wi-char').addEventListener('change', async (e) => {
      const val = e.target.value;
      if (ctx.characterId !== undefined && typeof ctx.writeExtensionField === 'function') {
        await ctx.writeExtensionField(ctx.characterId, 'world', val);
      } else if (charObj?.data?.extensions) {
        charObj.data.extensions.world = val;
      }
      renderLorebookPopover();
    });

    document.getElementById('td-wi-persona').addEventListener('change', (e) => {
      const val = e.target.value;
      if (activeAvatar && ctx.powerUserSettings?.persona_descriptions) {
        if (!ctx.powerUserSettings.persona_descriptions[activeAvatar]) {
          ctx.powerUserSettings.persona_descriptions[activeAvatar] = { description: '', position: 0 };
        }
        ctx.powerUserSettings.persona_descriptions[activeAvatar].lorebook = val;
        ctx.saveSettingsDebounced?.();
      }
      renderLorebookPopover();
    });

    document.getElementById('td-wi-chat').addEventListener('change', async (e) => {
      const val = e.target.value;
      if (ctx.chatMetadata) {
        if (val) ctx.chatMetadata.world_info = val;
        else delete ctx.chatMetadata.world_info;
        await ctx.saveMetadata?.();
      }
      renderLorebookPopover();
    });

    document.getElementById('td-wi-global-toggle').addEventListener('click', () => {
      document.getElementById('td-wi-global-acc').classList.toggle('open');
    });

    pop.querySelectorAll('.td-global-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const bookName = cb.dataset.book;
        const checked = cb.checked;
        if (wiSelect) {
          const opt = Array.from(wiSelect.options).find(o => o.textContent.trim() === bookName);
          if (opt) {
            opt.selected = checked;
            jQuery(wiSelect).trigger('change');
          }
        }
        setTimeout(() => renderLorebookPopover(), 80);
      });
    });

    pop.querySelectorAll('.td-book-acc').forEach(acc => {
      const head = acc.querySelector('.td-book-head');
      const body = acc.querySelector('.td-book-entries');
      const bookName = acc.dataset.book;

      head.addEventListener('click', async () => {
        const willOpen = !acc.classList.contains('open');
        acc.classList.toggle('open', willOpen);
        if (!willOpen || body.dataset.loaded === '1') return;

        body.innerHTML = `<div class="td-pop-empty" style="padding:8px;">Loading entries...</div>`;
        const data = await loadBookData(bookName);
        if (!data || !data.entries) {
          body.innerHTML = `<div class="td-pop-empty" style="padding:8px;">Could not load entries.</div>`;
          return;
        }

        const entryList = Object.values(data.entries);
        body.dataset.loaded = '1';

        if (!entryList.length) {
          body.innerHTML = `<div class="td-pop-empty" style="padding:8px;">Book has no entries.</div>`;
          return;
        }

        body.innerHTML = entryList.map(entry => {
          const title = entry.comment || (Array.isArray(entry.key) ? entry.key.join(', ') : '') || `Entry #${entry.uid}`;
          const keys = Array.isArray(entry.key) ? entry.key.join(', ') : '';
          return `
            <div class="td-toggle-row" style="flex-direction:column;align-items:stretch;" data-uid="${entry.uid}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div class="td-pop-text">
                  <div class="td-pop-title" style="font-size:12px;">${escapeHtml(title)}</div>
                  ${keys ? `<div class="td-pop-sub" style="font-size:10px;">${escapeHtml(keys)}</div>` : ''}
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  <button type="button" class="td-btn td-edit-entry-btn" style="padding:2px 6px;font-size:10px;" title="Quick Edit">✎</button>
                  <label class="td-switch">
                    <input type="checkbox" class="td-entry-cb" ${!entry.disable ? 'checked' : ''}>
                    <span class="td-slider"></span>
                  </label>
                </div>
              </div>
              <div class="td-entry-edit-box" style="display:none;">
                <input type="text" class="td-pop-search td-edit-keys" style="padding:5px 7px;font-size:11px;" placeholder="Keywords (comma-separated)" value="${escapeHtml(keys)}">
                <textarea class="td-edit-content">${escapeHtml(entry.content || '')}</textarea>
                <div style="display:flex;justify-content:flex-end;gap:6px;">
                  <button type="button" class="td-btn td-cancel-edit" style="padding:4px 8px;font-size:11px;">Cancel</button>
                  <button type="button" class="td-btn done td-save-edit" style="padding:4px 9px;font-size:11px;">Save</button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        body.querySelectorAll('.td-toggle-row').forEach(row => {
          const uid = row.dataset.uid;
          const entryObj = data.entries[uid] || Object.values(data.entries).find(e => String(e.uid) === String(uid));
          if (!entryObj) return;

          row.querySelector('.td-entry-cb').addEventListener('change', async (e) => {
            entryObj.disable = !e.target.checked;
            await saveBookData(bookName, data);
          });

          const editBox = row.querySelector('.td-entry-edit-box');
          row.querySelector('.td-edit-entry-btn').addEventListener('click', () => {
            editBox.style.display = editBox.style.display === 'none' ? 'flex' : 'none';
          });
          row.querySelector('.td-cancel-edit').addEventListener('click', () => {
            editBox.style.display = 'none';
          });
          row.querySelector('.td-save-edit').addEventListener('click', async (e) => {
            const btn = e.target;
            btn.textContent = 'Saving...';
            entryObj.key = row.querySelector('.td-edit-keys').value.split(',').map(k => k.trim()).filter(Boolean);
            entryObj.content = row.querySelector('.td-edit-content').value;
            await saveBookData(bookName, data);
            btn.textContent = 'Saved!';
            setTimeout(() => {
              btn.textContent = 'Save';
              editBox.style.display = 'none';
            }, 600);
          });
        });
      });
    });
  }

  // === Impersonate & Continue Prompt Sync / Custom Override ===
  function getPresetUtilityPrompt(type) {
    const ctx = getCtx();
    const isImp = type === 'impersonate';
    const domId = isImp ? 'impersonation_prompt_textarea' : 'continue_nudge_prompt_textarea';
    const key = isImp ? 'impersonation_prompt' : 'continue_nudge_prompt';
    const domEl = document.getElementById(domId);
    if (domEl && typeof domEl.value === 'string') return domEl.value;
    if (ctx.chatCompletionSettings && typeof ctx.chatCompletionSettings[key] === 'string') {
      return ctx.chatCompletionSettings[key];
    }
    return '';
  }

  function setPresetUtilityPrompt(type, value) {
    const ctx = getCtx();
    const isImp = type === 'impersonate';
    const domId = isImp ? 'impersonation_prompt_textarea' : 'continue_nudge_prompt_textarea';
    const key = isImp ? 'impersonation_prompt' : 'continue_nudge_prompt';
    const strVal = String(value ?? '');

    if (ctx.chatCompletionSettings) {
      ctx.chatCompletionSettings[key] = strVal;
    }
    const domEl = document.getElementById(domId);
    if (domEl) {
      domEl.value = strVal;
      domEl.dispatchEvent(new Event('input', { bubbles: true }));
      domEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function isContinuePrefillOn() {
    const domEl = document.getElementById('continue_prefill');
    if (domEl) return Boolean(domEl.checked);
    return Boolean(getCtx().chatCompletionSettings?.continue_prefill);
  }

  async function runImpersonateAction() {
    const cfg = getConfig();
    if (cfg.impersonateMode === 'custom' && cfg.customImpersonatePrompt.trim()) {
      const cleanPrompt = cfg.customImpersonatePrompt.trim().replace(/\r?\n/g, ' ');
      await runSlash(`/impersonate ${cleanPrompt}`, '#option_impersonate');
      return;
    }
    await runSlash('/impersonate', '#option_impersonate');
  }

  async function runContinueAction() {
    const cfg = getConfig();
    if (cfg.continueMode === 'custom' && cfg.customContinuePrompt.trim()) {
      const original = getPresetUtilityPrompt('continue');
      setPresetUtilityPrompt('continue', cfg.customContinuePrompt.trim());
      try {
        await runSlash('/continue', '#option_continue');
      } finally {
        setTimeout(() => {
          setPresetUtilityPrompt('continue', original);
        }, 450);
      }
      return;
    }
    await runSlash('/continue', '#option_continue');
  }

  // === 5. Preset & Prompt Manager Popover ===
  function renderPresetPopover() {
    const pop = document.getElementById('td-popover');
    const cfg = getConfig();

    const presetSel = document.getElementById('settings_preset_openai');
    const presetOpts = presetSel
      ? Array.from(presetSel.options).map(o => ({ value: o.value, label: o.textContent.trim(), selected: o.selected }))
      : [];

    const tempEl = document.getElementById('temp_openai');
    const ctxEl = document.getElementById('openai_max_context');
    const respEl = document.getElementById('openai_max_tokens');

    const curTemp = tempEl ? parseFloat(tempEl.value) : 1.0;
    const curCtx = ctxEl ? parseInt(ctxEl.value, 10) : 32768;
    const curResp = respEl ? parseInt(respEl.value, 10) : 2048;

    pop.innerHTML = `
      <div class="td-pop-header">
        <span class="td-pop-heading">Quick Preset</span>
        <button type="button" class="td-btn" id="td-pre-open-native" style="padding:3px 8px;font-size:10.5px;">Full Settings</button>
      </div>
      <div class="td-pop-body" id="td-pre-body">
        ${
          presetOpts.length
            ? `<div class="td-field-block" style="flex-shrink:0;">
                 <span class="td-field-label">Active Preset</span>
                 <select class="td-select" id="td-pre-select">
                   ${presetOpts.map(o => `<option value="${escapeHtml(o.value)}" ${o.selected ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
                 </select>
               </div>`
            : ''
        }

        <div class="td-field-block" style="flex-shrink:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="td-field-label">Temperature</span>
            <span id="td-temp-val" style="font-size:12px;font-weight:600;color:var(--td-text);">${curTemp.toFixed(2)}</span>
          </div>
          <div class="td-range-row">
            <input type="range" id="td-pre-temp" min="0" max="2" step="0.05" value="${curTemp}">
          </div>
        </div>

        <div class="td-param-grid" style="flex-shrink:0;">
          <div class="td-field-block">
            <span class="td-field-label">Context Size</span>
            <input type="number" step="1000" min="1024" class="td-num-input" id="td-pre-ctx" value="${curCtx}">
          </div>
          <div class="td-field-block">
            <span class="td-field-label">Max Response</span>
            <input type="number" step="100" min="64" class="td-num-input" id="td-pre-resp" value="${curResp}">
          </div>
        </div>

        <div class="td-acc" id="td-util-prompts-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-util-prompts-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Impersonate & Continue Prompts</span>
            </span>
            <span class="td-pop-count">${cfg.impersonateMode === 'custom' || cfg.continueMode === 'custom' ? 'Custom' : 'Preset'}</span>
          </button>
          <div class="td-acc-body">
            <div class="td-field-block">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="td-field-label">Impersonate Prompt</span>
                <select class="td-select" id="td-imp-mode" style="width:auto;padding:3px 7px;font-size:11px;">
                  <option value="preset" ${cfg.impersonateMode === 'preset' ? 'selected' : ''}>Sync with Preset</option>
                  <option value="custom" ${cfg.impersonateMode === 'custom' ? 'selected' : ''}>Custom Override</option>
                </select>
              </div>
              <div style="display:flex;gap:5px;align-items:center;">
                <select class="td-select" id="td-imp-tpl-select" style="flex:1;padding:4px 7px;font-size:11px;">
                  <option value="">— Saved Templates (${cfg.impersonateTemplates.length}) —</option>
                  ${cfg.impersonateTemplates.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`).join('')}
                </select>
                <button type="button" class="td-btn" id="td-imp-tpl-save" style="padding:4px 7px;font-size:10.5px;flex-shrink:0;" title="Save current text as reusable template">+ Save</button>
                <button type="button" class="td-btn" id="td-imp-tpl-del" style="padding:4px 7px;font-size:10.5px;flex-shrink:0;" title="Delete selected template">✕</button>
              </div>
              <textarea class="td-summary-area" id="td-imp-text" style="min-height:68px;" placeholder="Impersonate prompt...">${escapeHtml(cfg.impersonateMode === 'custom' ? cfg.customImpersonatePrompt : getPresetUtilityPrompt('impersonate'))}</textarea>
              <div style="display:flex;justify-content:space-between;gap:6px;">
                <button type="button" class="td-btn" id="td-imp-pull" style="padding:4px 8px;font-size:10.5px;display:${cfg.impersonateMode === 'custom' ? 'inline-flex' : 'none'};">↺ Pull Preset</button>
                <button type="button" class="td-btn done" id="td-imp-save" style="padding:4px 10px;font-size:10.5px;margin-left:auto;">${cfg.impersonateMode === 'custom' ? 'Save Custom' : 'Save to Preset'}</button>
              </div>
            </div>

            <div class="td-field-block" style="padding-top:6px;border-top:1px solid var(--td-border-soft);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="td-field-label">Continue Nudge</span>
                <select class="td-select" id="td-cont-mode" style="width:auto;padding:3px 7px;font-size:11px;">
                  <option value="preset" ${cfg.continueMode === 'preset' ? 'selected' : ''}>Sync with Preset</option>
                  <option value="custom" ${cfg.continueMode === 'custom' ? 'selected' : ''}>Custom Override</option>
                </select>
              </div>
              <div style="display:flex;gap:5px;align-items:center;">
                <select class="td-select" id="td-cont-tpl-select" style="flex:1;padding:4px 7px;font-size:11px;">
                  <option value="">— Saved Templates (${cfg.continueTemplates.length}) —</option>
                  ${cfg.continueTemplates.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`).join('')}
                </select>
                <button type="button" class="td-btn" id="td-cont-tpl-save" style="padding:4px 7px;font-size:10.5px;flex-shrink:0;" title="Save current text as reusable template">+ Save</button>
                <button type="button" class="td-btn" id="td-cont-tpl-del" style="padding:4px 7px;font-size:10.5px;flex-shrink:0;" title="Delete selected template">✕</button>
              </div>
              <textarea class="td-summary-area" id="td-cont-text" style="min-height:68px;" placeholder="Continue nudge prompt...">${escapeHtml(cfg.continueMode === 'custom' ? cfg.customContinuePrompt : getPresetUtilityPrompt('continue'))}</textarea>
              ${isContinuePrefillOn() ? `<div class="td-cache-note" style="font-size:10px;">Note: <b>Continue Prefill</b> is ON in your preset, so SillyTavern skips Continue Nudge until Continue Prefill is turned off.</div>` : ''}
              <div style="display:flex;justify-content:space-between;gap:6px;">
                <button type="button" class="td-btn" id="td-cont-pull" style="padding:4px 8px;font-size:10.5px;display:${cfg.continueMode === 'custom' ? 'inline-flex' : 'none'};">↺ Pull Preset</button>
                <button type="button" class="td-btn done" id="td-cont-save" style="padding:4px 10px;font-size:10.5px;margin-left:auto;">${cfg.continueMode === 'custom' ? 'Save Custom' : 'Save to Preset'}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="td-pop-section" style="margin-top:4px;flex-shrink:0;">
          <span>Prompt Toggles</span>
          <span class="td-pop-count" id="td-pm-count">0</span>
        </div>

        <input type="text" class="td-pop-search" id="td-pm-search" placeholder="Filter prompts..." style="padding:6px 9px;font-size:12px;flex-shrink:0;">
        <div id="td-pm-list" style="display:flex;flex-direction:column;gap:5px;flex-shrink:0;"></div>
      </div>
    `;

    document.getElementById('td-pre-open-native').addEventListener('click', () => {
      closePopover();
      clickFirst(['#ai-config-button .drawer-icon', '#leftNavDrawerIcon', '#ai-config-button']);
    });

    const syncNativeInput = (nativeEl, val) => {
      if (!nativeEl) return;
      nativeEl.value = val;
      nativeEl.dispatchEvent(new Event('input', { bubbles: true }));
      nativeEl.dispatchEvent(new Event('change', { bubbles: true }));
    };

    document.getElementById('td-pre-select')?.addEventListener('change', (e) => {
      if (presetSel) {
        jQuery(presetSel).val(e.target.value).trigger('change');
        setTimeout(() => {
          renderContextBar();
          renderPresetPopover();
        }, 250);
      }
    });

    document.getElementById('td-pre-temp').addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      document.getElementById('td-temp-val').textContent = v.toFixed(2);
      syncNativeInput(tempEl, v);
      const tempNum = document.getElementById('temp_counter_openai');
      if (tempNum) syncNativeInput(tempNum, v);
    });

    document.getElementById('td-pre-ctx').addEventListener('change', (e) => {
      syncNativeInput(ctxEl, parseInt(e.target.value, 10) || curCtx);
      setTimeout(() => renderContextBar(), 60);
    });

    document.getElementById('td-pre-resp').addEventListener('change', (e) => {
      syncNativeInput(respEl, parseInt(e.target.value, 10) || curResp);
    });

    const getActivePromptEntries = () => {
      // 1. Prefer live Prompt Manager DOM if SillyTavern has already rendered it
      const domItems = Array.from(document.querySelectorAll('#completion_prompt_manager_list li.completion_prompt_manager_prompt'));
      const fromDom = domItems
        .map(li => {
          const nameEl = li.querySelector('.completion_prompt_manager_prompt_name a, .completion_prompt_manager_prompt_name');
          const toggleBtn = li.querySelector('.prompt-manager-toggle-action');
          const name = (nameEl?.textContent || '').trim();
          const isDisabled = li.classList.contains('completion_prompt_manager_prompt_disabled');
          return {
            name,
            isDisabled,
            hasToggle: Boolean(toggleBtn),
            toggle: () => toggleBtn.click(),
          };
        })
        .filter(p => p.name && p.hasToggle);

      if (fromDom.length) return fromDom;

      // 2. Auto-sync directly from active preset settings (works before opening ST's Preset drawer)
      const ctx = getCtx();
      const oai = ctx.chatCompletionSettings;
      if (!oai || !Array.isArray(oai.prompts)) return [];

      const byId = new Map(oai.prompts.map(p => [p.identifier, p]));
      const orders = Array.isArray(oai.prompt_order) ? oai.prompt_order : [];
      const activeOrderObj =
        orders.find(o => Number(o?.character_id) === 100001) ||
        orders.find(o => Number(o?.character_id) === 100000) ||
        orders[0];

      const orderList = Array.isArray(activeOrderObj?.order) ? activeOrderObj.order : [];

      if (orderList.length) {
        return orderList
          .map(entry => {
            const p = byId.get(entry.identifier);
            if (!p || !p.name) return null;
            return {
              name: String(p.name).trim(),
              isDisabled: entry.enabled === false,
              toggle: (checked) => {
                entry.enabled = Boolean(checked);
                const liveBtn = document.querySelector(
                  `#completion_prompt_manager_list li[data-pm-identifier="${CSS.escape(entry.identifier)}"] .prompt-manager-toggle-action`
                );
                if (liveBtn) {
                  liveBtn.click();
                } else {
                  ctx.saveSettingsDebounced?.();
                }
              },
            };
          })
          .filter(Boolean);
      }

      return oai.prompts
        .filter(p => p && p.name && !p.marker)
        .map(p => ({
          name: String(p.name).trim(),
          isDisabled: p.enabled === false,
          toggle: (checked) => {
            p.enabled = Boolean(checked);
            ctx.saveSettingsDebounced?.();
          },
        }));
    };

    const drawPrompts = (q = '') => {
      const listEl = document.getElementById('td-pm-list');
      const countEl = document.getElementById('td-pm-count');
      if (!listEl) return;

      const query = q.trim().toLowerCase();
      const parsed = getActivePromptEntries().filter(p => !query || p.name.toLowerCase().includes(query));

      if (countEl) countEl.textContent = String(parsed.length);

      if (!parsed.length) {
        listEl.innerHTML = `<div class="td-pop-empty" style="padding:10px;">No toggleable prompts found.</div>`;
        return;
      }

      listEl.innerHTML = '';
      parsed.forEach(p => {
        const row = document.createElement('div');
        row.className = 'td-toggle-row';
        row.innerHTML = `
          <span class="td-pop-title" style="font-size:12px;">${escapeHtml(p.name)}</span>
          <label class="td-switch">
            <input type="checkbox" ${!p.isDisabled ? 'checked' : ''}>
            <span class="td-slider"></span>
          </label>
        `;
        row.querySelector('input').addEventListener('change', (e) => {
          p.toggle(e.target.checked);
        });
        listEl.appendChild(row);
      });
    };

    document.getElementById('td-util-prompts-toggle')?.addEventListener('click', () => {
      document.getElementById('td-util-prompts-acc')?.classList.toggle('open');
    });

    const impModeEl = document.getElementById('td-imp-mode');
    const impTextEl = document.getElementById('td-imp-text');
    const impPullEl = document.getElementById('td-imp-pull');
    const impSaveEl = document.getElementById('td-imp-save');

    impModeEl?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.impersonateMode = e.target.value;
      if (curr.impersonateMode === 'custom' && !curr.customImpersonatePrompt.trim()) {
        curr.customImpersonatePrompt = getPresetUtilityPrompt('impersonate');
      }
      saveConfig(curr);
      impTextEl.value = curr.impersonateMode === 'custom' ? curr.customImpersonatePrompt : getPresetUtilityPrompt('impersonate');
      impPullEl.style.display = curr.impersonateMode === 'custom' ? 'inline-flex' : 'none';
      impSaveEl.textContent = curr.impersonateMode === 'custom' ? 'Save Custom' : 'Save to Preset';
    });

    impPullEl?.addEventListener('click', () => {
      impTextEl.value = getPresetUtilityPrompt('impersonate');
    });

    impSaveEl?.addEventListener('click', () => {
      const curr = getConfig();
      const val = impTextEl.value;
      if (curr.impersonateMode === 'custom') {
        curr.customImpersonatePrompt = val;
        saveConfig(curr);
        notify('Custom Impersonate prompt saved.', 'Quick Preset', 'success');
      } else {
        setPresetUtilityPrompt('impersonate', val);
        notify('Impersonate prompt synced to active preset.', 'Quick Preset', 'success');
      }
    });

    const contModeEl = document.getElementById('td-cont-mode');
    const contTextEl = document.getElementById('td-cont-text');
    const contPullEl = document.getElementById('td-cont-pull');
    const contSaveEl = document.getElementById('td-cont-save');

    contModeEl?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.continueMode = e.target.value;
      if (curr.continueMode === 'custom' && !curr.customContinuePrompt.trim()) {
        curr.customContinuePrompt = getPresetUtilityPrompt('continue');
      }
      saveConfig(curr);
      contTextEl.value = curr.continueMode === 'custom' ? curr.customContinuePrompt : getPresetUtilityPrompt('continue');
      contPullEl.style.display = curr.continueMode === 'custom' ? 'inline-flex' : 'none';
      contSaveEl.textContent = curr.continueMode === 'custom' ? 'Save Custom' : 'Save to Preset';
    });

    contPullEl?.addEventListener('click', () => {
      contTextEl.value = getPresetUtilityPrompt('continue');
    });

    contSaveEl?.addEventListener('click', () => {
      const curr = getConfig();
      const val = contTextEl.value;
      if (curr.continueMode === 'custom') {
        curr.customContinuePrompt = val;
        saveConfig(curr);
        notify('Custom Continue Nudge saved.', 'Quick Preset', 'success');
      } else {
        setPresetUtilityPrompt('continue', val);
        notify('Continue Nudge synced to active preset.', 'Quick Preset', 'success');
      }
    });

    const bindPromptTemplates = (kind, selectId, saveBtnId, delBtnId, textEl) => {
      const tplKey = kind === 'impersonate' ? 'impersonateTemplates' : 'continueTemplates';
      const label = kind === 'impersonate' ? 'Impersonate' : 'Continue';
      const selEl = document.getElementById(selectId);

      const redrawOptions = (selectedId = '') => {
        const list = getConfig()[tplKey] || [];
        if (!selEl) return;
        selEl.innerHTML =
          `<option value="">— Saved Templates (${list.length}) —</option>` +
          list.map(t => `<option value="${escapeHtml(t.id)}" ${t.id === selectedId ? 'selected' : ''}>${escapeHtml(t.name)}</option>`).join('');
      };

      selEl?.addEventListener('change', (e) => {
        const id = e.target.value;
        if (!id) return;
        const curr = getConfig();
        const found = (curr[tplKey] || []).find(t => t.id === id);
        if (!found) return;
        textEl.value = found.text;
        if (kind === 'impersonate' && curr.impersonateMode === 'custom') {
          curr.customImpersonatePrompt = found.text;
          saveConfig(curr);
        } else if (kind === 'continue' && curr.continueMode === 'custom') {
          curr.customContinuePrompt = found.text;
          saveConfig(curr);
        }
        notify(`Loaded ${label} template: ${found.name}`, 'Templates', 'info');
      });

      document.getElementById(saveBtnId)?.addEventListener('click', () => {
        const text = (textEl.value || '').trim();
        if (!text) {
          notify('Write a prompt first before saving a template.', 'Templates', 'warning');
          return;
        }
        const name = window.prompt(`Name for this ${label} template:`);
        if (!name || !name.trim()) return;
        const curr = getConfig();
        const id = `tpl_${Date.now()}`;
        curr[tplKey].push({ id, name: name.trim(), text });
        saveConfig(curr);
        redrawOptions(id);
        notify(`Saved ${label} template: ${name.trim()}`, 'Templates', 'success');
      });

      document.getElementById(delBtnId)?.addEventListener('click', () => {
        const id = selEl?.value;
        if (!id) {
          notify('Select a saved template to delete.', 'Templates', 'info');
          return;
        }
        const curr = getConfig();
        const target = (curr[tplKey] || []).find(t => t.id === id);
        curr[tplKey] = (curr[tplKey] || []).filter(t => t.id !== id);
        saveConfig(curr);
        redrawOptions('');
        notify(`Deleted template: ${target?.name || ''}`, 'Templates', 'info');
      });
    };

    bindPromptTemplates('impersonate', 'td-imp-tpl-select', 'td-imp-tpl-save', 'td-imp-tpl-del', impTextEl);
    bindPromptTemplates('continue', 'td-cont-tpl-select', 'td-cont-tpl-save', 'td-cont-tpl-del', contTextEl);

    document.getElementById('td-pm-search').addEventListener('input', e => drawPrompts(e.target.value));
    drawPrompts('');
  }

  // === 6. Chat Summary, Auto-Hide & Memory Lorebook Popover ===
  async function renderSummaryPopover() {
    const pop = document.getElementById('td-popover');
    if (!pop) return;

    const ctx = getCtx();
    const cfg = getConfig();
    const st = getChatSummaryState();
    const chat = ctx.chat || [];
    const totalMsgs = chat.length;
    const visibleCount = getVisibleChatIndices().length;
    const hiddenCount = Math.max(0, totalMsgs - visibleCount);

    const defaultFrom = Math.min(totalMsgs || 1, Math.max(1, (st.lastIdx ?? -1) + 2));
    const defaultTo = Math.max(1, totalMsgs);
    const unsummarized = getUnsummarizedCount();
    const unsummarizedWords = getUnsummarizedWordCount();

    const profiles = getConnectionProfiles();
    const profileOpts =
      `<option value="">Use Current Chat Connection</option>` +
      profiles.map(p => `<option value="${escapeHtml(p.id)}" ${p.id === cfg.summaryConnectionProfile ? 'selected' : ''}>${escapeHtml(p.name)} (${escapeHtml(p.subtitle)})</option>`).join('');

    const wi = await getWorldInfoModule();
    const wiSelect = document.getElementById('world_info');
    const allBooks = Array.isArray(wi.world_names) && wi.world_names.length
      ? [...wi.world_names]
      : wiSelect
        ? Array.from(wiSelect.options).map(o => o.textContent.trim()).filter(Boolean)
        : [];

    const activeMemoryBook = ctx.chatMetadata?.td_memory_book || '';
    const loreTargetOpts =
      `<option value="__auto__" ${cfg.loreBuilderTarget === '__auto__' ? 'selected' : ''}>✦ Auto-Create / Reuse Chat Memory Book${activeMemoryBook ? ` (${escapeHtml(activeMemoryBook)})` : ''}</option>` +
      allBooks.map(b => `<option value="${escapeHtml(b)}" ${b === cfg.loreBuilderTarget ? 'selected' : ''}>Update Existing: ${escapeHtml(b)}</option>`).join('');

    pop.innerHTML = `
      <div class="td-pop-header">
        <span class="td-pop-heading">Chat Summary</span>
        <span class="td-pop-count">${unsummarized} msgs · ${unsummarizedWords}w new</span>
      </div>
      <div class="td-pop-body" id="td-sum-body">
        <div class="td-param-grid" style="flex-shrink:0;">
          <div class="td-field-block">
            <span class="td-field-label">From Msg #</span>
            <input type="number" min="1" max="${defaultTo}" class="td-num-input" id="td-sum-from" value="${defaultFrom}">
          </div>
          <div class="td-field-block">
            <span class="td-field-label">To Msg #</span>
            <input type="number" min="1" max="${defaultTo}" class="td-num-input" id="td-sum-to" value="${defaultTo}">
          </div>
        </div>

        <div class="td-chip-row" style="flex-shrink:0;">
          <button type="button" class="td-chip" id="td-sum-q-since">Since Last (#${defaultFrom}–${defaultTo})</button>
          <button type="button" class="td-chip" id="td-sum-q-last10">Last 10</button>
          <button type="button" class="td-chip" id="td-sum-q-all">All (1–${defaultTo})</button>
        </div>

        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button type="button" class="td-btn done" id="td-sum-gen-append" style="flex:1;">✦ Summarize & Append</button>
          <button type="button" class="td-btn" id="td-sum-gen-replace">Replace</button>
        </div>

        <div class="td-field-block" style="flex-shrink:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="td-field-label">Saved Summary (editable)</span>
            <button type="button" class="td-btn" id="td-sum-restore" style="padding:2px 7px;font-size:10px;" ${st.prevText ? '' : 'disabled'}>↺ Restore Previous</button>
          </div>
          <textarea class="td-summary-area" id="td-sum-text" placeholder="Your chat summary will appear here...">${escapeHtml(st.text || '')}</textarea>
        </div>

        <div style="display:flex;justify-content:space-between;gap:6px;flex-shrink:0;">
          <button type="button" class="td-btn" id="td-sum-copy">Copy</button>
          <button type="button" class="td-btn" id="td-sum-save">Save Changes</button>
        </div>

        <!-- Dropdown 1: Summary Settings (Connection, Target Words, Builder, Frequency) -->
        <div class="td-acc" id="td-sum-settings-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-sum-settings-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Summary Settings</span>
            </span>
            <span class="td-pop-count">${cfg.summaryPaused ? 'PAUSED' : cfg.summaryTargetWords > 0 ? `${cfg.summaryTargetWords}w` : 'Active'}</span>
          </button>
          <div class="td-acc-body">
            <div class="td-field-block">
              <span class="td-field-label">Summary Connection Profile (cheaper model)</span>
              <select class="td-select" id="td-sum-conn">${profileOpts}</select>
            </div>

            <div class="td-param-grid">
              <div class="td-field-block">
                <span class="td-field-label">Prompt Builder</span>
                <select class="td-select" id="td-sum-builder">
                  <option value="raw" ${cfg.summaryPromptBuilder === 'raw' ? 'selected' : ''}>Raw (Clean)</option>
                  <option value="classic" ${cfg.summaryPromptBuilder === 'classic' ? 'selected' : ''}>Classic (In-Context)</option>
                </select>
              </div>
              <div class="td-field-block">
                <span class="td-field-label">Auto-Inject Summary</span>
                <select class="td-select" id="td-sum-inject">
                  <option value="top" ${st.injectMode === 'top' ? 'selected' : ''}>System (Cache-friendly)</option>
                  <option value="in_chat" ${st.injectMode === 'in_chat' ? 'selected' : ''}>In-Chat (Depth 4)</option>
                  <option value="off" ${st.injectMode === 'off' ? 'selected' : ''}>Off (Notes Only)</option>
                </select>
              </div>
            </div>

            <div class="td-param-grid">
              <div class="td-field-block">
                <span class="td-field-label">Target Length (words)</span>
                <input type="number" min="0" step="50" class="td-num-input" id="td-sum-words" value="${cfg.summaryTargetWords}">
              </div>
              <div class="td-field-block">
                <span class="td-field-label">API Response (0 = default)</span>
                <input type="number" min="0" step="100" class="td-num-input" id="td-sum-resptok" value="${cfg.summaryResponseTokens}">
              </div>
            </div>

            <div class="td-param-grid">
              <div class="td-field-block">
                <span class="td-field-label">Max Msgs / Request (0 = all)</span>
                <input type="number" min="0" step="5" class="td-num-input" id="td-sum-maxmsgs" value="${cfg.summaryMaxMessages}">
              </div>
              <div class="td-field-block">
                <span class="td-field-label">Update Every N Msgs (0 = off)</span>
                <input type="number" min="0" step="5" class="td-num-input" id="td-sum-remind" value="${cfg.summaryRemindEvery}">
              </div>
            </div>

            <div class="td-field-block">
              <span class="td-field-label">Update Every N Words (0 = off)</span>
              <input type="number" min="0" step="200" class="td-num-input" id="td-sum-wordfreq" value="${cfg.summaryUpdateEveryWords}">
            </div>

            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">Auto-Summarize (No Hide)</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Auto-run on msg/word frequency above</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-sum-auto-cb" ${cfg.autoSummarizeEnabled ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">Pause Auto-Summary & Reminders</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Temporarily pause background triggers</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-sum-pause-cb" ${cfg.summaryPaused ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">No WI / AN (Classic mode)</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Skip World Info & Author's Note</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-sum-nowian-cb" ${cfg.summaryNoWIAN ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <div class="td-field-block">
              <span class="td-field-label">Summary Prompt (supports {{words}})</span>
              <textarea class="td-summary-area" id="td-sum-prompt-input" style="min-height:84px;">${escapeHtml(cfg.summaryInstruction)}</textarea>
              <div style="display:flex;justify-content:space-between;gap:6px;">
                <button type="button" class="td-btn" id="td-sum-prompt-reset">Reset Default</button>
                <button type="button" class="td-btn done" id="td-sum-prompt-save">Save Prompt</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Dropdown 2: Auto-Hide Context Guard -->
        <div class="td-acc" id="td-ah-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-ah-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Auto-Hide Context Guard</span>
            </span>
            <span class="td-pop-count">${cfg.autoHideEnabled ? `ON · ${cfg.autoHideThresholdPct}%` : 'OFF'}</span>
          </button>
          <div class="td-acc-body">
            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">Auto-Hide Older Messages</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Batch-hide before hitting context cap</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-ah-enabled" ${cfg.autoHideEnabled ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">Summarize Before Hiding</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Auto-append summary, then hide batch</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-ah-summarize" ${cfg.autoHideSummarize ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <div class="td-param-grid">
              <div class="td-field-block">
                <span class="td-field-label">Trigger at Context %</span>
                <input type="number" min="40" max="98" step="5" class="td-num-input" id="td-ah-pct" value="${cfg.autoHideThresholdPct}">
              </div>
              <div class="td-field-block">
                <span class="td-field-label">Keep Last Visible</span>
                <input type="number" min="2" max="100" step="2" class="td-num-input" id="td-ah-keep" value="${cfg.autoHideKeepLast}">
              </div>
            </div>

            <div style="font-size:10.5px;color:var(--td-muted);display:flex;justify-content:space-between;">
              <span>Visible in context: <b style="color:var(--td-text);">${visibleCount}</b></span>
              <span>Hidden: <b style="color:var(--td-text);">${hiddenCount}</b></span>
            </div>

            <div style="display:flex;gap:6px;">
              <button type="button" class="td-btn done" id="td-ah-run-now" style="flex:1;">
                ${cfg.autoHideSummarize ? '✂ Summarize & Hide Now' : '✂ Hide Older Now'}
              </button>
              <button type="button" class="td-btn" id="td-ah-unhide-all" ${hiddenCount === 0 ? 'disabled' : ''}>
                Unhide All
              </button>
            </div>
          </div>
        </div>

        <!-- Dropdown 3: Memory Lorebook Builder (Template by @yhul on Discord) -->
        <div class="td-acc" id="td-lb-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-lb-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Memory Lorebook Builder</span>
            </span>
            <span class="td-pop-count">@yhul v2</span>
          </button>
          <div class="td-acc-body">
            <div class="td-cache-note">
              Converts your Saved Summary into a structured SillyTavern chat-memory lorebook and auto-attaches it to this chat. Default template & rules by <b>@yhul</b> on Discord.
            </div>

            <div class="td-field-block">
              <span class="td-field-label">Target Lorebook</span>
              <select class="td-select" id="td-lb-target">${loreTargetOpts}</select>
            </div>

            <div class="td-field-block">
              <span class="td-field-label">Template Source</span>
              <select class="td-select" id="td-lb-tpl-mode">
                <option value="yhul" ${cfg.loreBuilderTemplateMode === 'yhul' ? 'selected' : ''}>Default: SIMPLE Chat Lorebook v2 (@yhul)</option>
                <option value="custom" ${cfg.loreBuilderTemplateMode === 'custom' ? 'selected' : ''}>Custom JSON Template</option>
              </select>
            </div>

            <div id="td-lb-custom-wrap" style="display:${cfg.loreBuilderTemplateMode === 'custom' ? 'flex' : 'none'};flex-direction:column;gap:5px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="td-field-label">Custom Lorebook JSON</span>
                <label class="td-btn" style="padding:2px 7px;font-size:10px;cursor:pointer;">
                  Upload .json
                  <input type="file" id="td-lb-file" accept=".json,application/json" style="display:none;">
                </label>
              </div>
              <textarea class="td-summary-area" id="td-lb-custom-json" style="min-height:74px;" placeholder='{"entries": {"0": {...}}}' >${escapeHtml(cfg.loreBuilderCustomTemplate)}</textarea>
            </div>

            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">Clear Summary After Sync</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Avoid double-injecting summary + lorebook</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-lb-clear-cb" ${cfg.loreBuilderClearSummary ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <div class="td-toggle-row">
              <div class="td-pop-text">
                <div class="td-pop-title" style="font-size:12px;">Auto-Sync After Auto-Summary</div>
                <div class="td-pop-sub" style="font-size:10.5px;">Uses 1 extra API call per auto-summary</div>
              </div>
              <label class="td-switch">
                <input type="checkbox" id="td-lb-autosync-cb" ${cfg.loreBuilderAutoSync ? 'checked' : ''}>
                <span class="td-slider"></span>
              </label>
            </div>

            <button type="button" class="td-btn done" id="td-lb-run" style="width:100%;">
              ✦ Build / Update Memory Lorebook
            </button>

            ${lastLoreChangelog ? `<div class="td-cache-note"><b>Last Sync:</b> ${escapeHtml(lastLoreChangelog)}</div>` : ''}
          </div>
        </div>
      </div>
    `;

    // Accordion toggles
    document.getElementById('td-sum-settings-toggle')?.addEventListener('click', () => {
      document.getElementById('td-sum-settings-acc')?.classList.toggle('open');
    });
    document.getElementById('td-ah-toggle')?.addEventListener('click', () => {
      document.getElementById('td-ah-acc')?.classList.toggle('open');
    });
    document.getElementById('td-lb-toggle')?.addEventListener('click', () => {
      document.getElementById('td-lb-acc')?.classList.toggle('open');
    });

    // Summary Settings handlers
    document.getElementById('td-sum-conn')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryConnectionProfile = e.target.value;
      saveConfig(curr);
      notify(e.target.value ? 'Dedicated summary connection saved.' : 'Summary set to use current chat connection.', 'Summary Settings', 'info');
    });
    document.getElementById('td-sum-builder')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryPromptBuilder = e.target.value;
      saveConfig(curr);
    });
    document.getElementById('td-sum-words')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryTargetWords = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveConfig(curr);
    });
    document.getElementById('td-sum-resptok')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryResponseTokens = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveConfig(curr);
    });
    document.getElementById('td-sum-maxmsgs')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryMaxMessages = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveConfig(curr);
    });
    document.getElementById('td-sum-remind')?.addEventListener('change', (e) => {
      const val = Math.max(0, parseInt(e.target.value, 10) || 0);
      const curr = getConfig();
      curr.summaryRemindEvery = val;
      saveConfig(curr);
      updateSummaryBadge(false);
    });
    document.getElementById('td-sum-wordfreq')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryUpdateEveryWords = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveConfig(curr);
    });
    document.getElementById('td-sum-auto-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autoSummarizeEnabled = e.target.checked;
      saveConfig(curr);
      notify(curr.autoSummarizeEnabled ? 'Auto-Summarize ON.' : 'Auto-Summarize OFF.', 'Chat Summary', 'info');
    });
    document.getElementById('td-sum-pause-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryPaused = e.target.checked;
      saveConfig(curr);
      notify(curr.summaryPaused ? 'Summary triggers paused.' : 'Summary triggers resumed.', 'Chat Summary', 'info');
    });
    document.getElementById('td-sum-nowian-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.summaryNoWIAN = e.target.checked;
      saveConfig(curr);
    });

    // Auto-Hide handlers
    document.getElementById('td-ah-enabled')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autoHideEnabled = e.target.checked;
      saveConfig(curr);
      notify(`Auto-Hide Context Guard: ${curr.autoHideEnabled ? 'ON' : 'OFF'}`, 'Auto-Hide', 'info');
      renderSummaryPopover();
    });
    document.getElementById('td-ah-summarize')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autoHideSummarize = e.target.checked;
      saveConfig(curr);
      renderSummaryPopover();
    });
    document.getElementById('td-ah-pct')?.addEventListener('change', (e) => {
      const val = Math.max(40, Math.min(98, parseInt(e.target.value, 10) || 80));
      const curr = getConfig();
      curr.autoHideThresholdPct = val;
      saveConfig(curr);
      e.target.value = val;
    });
    document.getElementById('td-ah-keep')?.addEventListener('change', (e) => {
      const val = Math.max(2, Math.min(100, parseInt(e.target.value, 10) || 10));
      const curr = getConfig();
      curr.autoHideKeepLast = val;
      saveConfig(curr);
      e.target.value = val;
    });
    document.getElementById('td-ah-run-now')?.addEventListener('click', (e) => {
      runBatchHide({ summarize: getConfig().autoHideSummarize, silentIfNone: false, btnEl: e.currentTarget });
    });
    document.getElementById('td-ah-unhide-all')?.addEventListener('click', () => {
      unhideAllMessages();
    });

    // Memory Lorebook Builder handlers
    document.getElementById('td-lb-target')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.loreBuilderTarget = e.target.value;
      saveConfig(curr);
    });
    document.getElementById('td-lb-tpl-mode')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.loreBuilderTemplateMode = e.target.value;
      saveConfig(curr);
      const wrap = document.getElementById('td-lb-custom-wrap');
      if (wrap) wrap.style.display = e.target.value === 'custom' ? 'flex' : 'none';
    });
    document.getElementById('td-lb-custom-json')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.loreBuilderCustomTemplate = e.target.value;
      saveConfig(curr);
    });
    document.getElementById('td-lb-file')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        try {
          JSON.parse(text);
          const curr = getConfig();
          curr.loreBuilderCustomTemplate = text;
          saveConfig(curr);
          const ta = document.getElementById('td-lb-custom-json');
          if (ta) ta.value = text;
          notify(`Loaded custom template: ${file.name}`, 'Memory Lorebook', 'success');
        } catch {
          notify('Uploaded file is not valid JSON.', 'Memory Lorebook', 'error');
        }
      };
      reader.readAsText(file);
    });
    document.getElementById('td-lb-clear-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.loreBuilderClearSummary = e.target.checked;
      saveConfig(curr);
    });
    document.getElementById('td-lb-autosync-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.loreBuilderAutoSync = e.target.checked;
      saveConfig(curr);
    });
    document.getElementById('td-lb-run')?.addEventListener('click', (e) => {
      buildOrUpdateMemoryLorebook({ btnEl: e.currentTarget, silent: false });
    });

    // Core Summary action handlers
    const fromEl = document.getElementById('td-sum-from');
    const toEl = document.getElementById('td-sum-to');
    const textEl = document.getElementById('td-sum-text');
    const promptInput = document.getElementById('td-sum-prompt-input');

    document.getElementById('td-sum-restore')?.addEventListener('click', async () => {
      const currSt = getChatSummaryState();
      if (!currSt.prevText) return;
      const swap = textEl.value;
      await saveChatSummaryState({ text: currSt.prevText, prevText: swap });
      notify('Previous summary restored.', 'Chat Summary', 'info');
      renderSummaryPopover();
    });

    document.getElementById('td-sum-prompt-save')?.addEventListener('click', () => {
      const val = promptInput.value.trim() || DEFAULT_SUM_INSTRUCTION;
      const curr = getConfig();
      curr.summaryInstruction = val;
      saveConfig(curr);
      notify('Custom summary prompt saved.', 'Chat Summary', 'success');
    });

    document.getElementById('td-sum-prompt-reset')?.addEventListener('click', () => {
      promptInput.value = DEFAULT_SUM_INSTRUCTION;
      const curr = getConfig();
      curr.summaryInstruction = DEFAULT_SUM_INSTRUCTION;
      saveConfig(curr);
      notify('Summary prompt reset to default.', 'Chat Summary', 'info');
    });

    document.getElementById('td-sum-q-since')?.addEventListener('click', () => {
      fromEl.value = defaultFrom;
      toEl.value = defaultTo;
    });
    document.getElementById('td-sum-q-last10')?.addEventListener('click', () => {
      fromEl.value = Math.max(1, defaultTo - 9);
      toEl.value = defaultTo;
    });
    document.getElementById('td-sum-q-all')?.addEventListener('click', () => {
      fromEl.value = 1;
      toEl.value = defaultTo;
    });

    const runSummary = async (mode) => {
      const currChat = getCtx().chat || [];
      if (!currChat.length) {
        notify('Chat is empty.', 'Summary', 'warning');
        return;
      }

      const activeInstruction = promptInput.value.trim() || DEFAULT_SUM_INSTRUCTION;
      const currCfg = getConfig();
      if (currCfg.summaryInstruction !== activeInstruction) {
        currCfg.summaryInstruction = activeInstruction;
        saveConfig(currCfg);
      }

      const f = Math.max(1, Math.min(currChat.length, parseInt(fromEl.value, 10) || 1));
      const t = Math.max(f, Math.min(currChat.length, parseInt(toEl.value, 10) || currChat.length));
      const indices = [];
      for (let i = f - 1; i < t; i++) indices.push(i);

      const btnAppend = document.getElementById('td-sum-gen-append');
      const btnReplace = document.getElementById('td-sum-gen-replace');
      btnAppend.disabled = true;
      btnReplace.disabled = true;
      btnAppend.textContent = 'Summarizing...';

      try {
        const result = await generateSummaryForIndices(indices, activeInstruction);
        const header = `[Messages #${f}–#${t}]`;
        const prev = textEl.value.trim();
        const combined =
          mode === 'append' && prev
            ? `${prev}\n\n${header}\n${result}`
            : `${header}\n${result}`;

        textEl.value = combined;
        await saveChatSummaryState({
          prevText: st.text || '',
          text: combined,
          lastIdx: Math.max(st.lastIdx ?? -1, t - 1),
        });
        notify(`Summarized messages #${f}–#${t}.`, 'Chat Summary', 'success');
        renderSummaryPopover();
      } catch (err) {
        notify(err.message || 'Failed to generate summary.', 'Summary Error', 'error');
        btnAppend.disabled = false;
        btnReplace.disabled = false;
        btnAppend.textContent = '✦ Summarize & Append';
      }
    };

    document.getElementById('td-sum-gen-append')?.addEventListener('click', () => runSummary('append'));
    document.getElementById('td-sum-gen-replace')?.addEventListener('click', () => runSummary('replace'));

    document.getElementById('td-sum-inject')?.addEventListener('change', async (e) => {
      await saveChatSummaryState({ injectMode: e.target.value, text: textEl.value });
      notify(`Summary injection set to: ${e.target.options[e.target.selectedIndex].text}`, 'Chat Summary', 'info');
    });

    document.getElementById('td-sum-save')?.addEventListener('click', async () => {
      await saveChatSummaryState({ prevText: st.text || '', text: textEl.value });
      notify('Summary saved.', 'Chat Summary', 'success');
    });

    document.getElementById('td-sum-copy')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(textEl.value || '');
      notify('Summary copied to clipboard.', 'Chat Summary', 'info');
    });
  }

  // === Ryse-Style Context Breakdown & Similar Prompt Detector ===
  function getEnabledPresetPromptsList() {
    const ctx = getCtx();
    const oai = ctx.chatCompletionSettings;
    if (!oai || !Array.isArray(oai.prompts)) return [];

    const byId = new Map(oai.prompts.map(p => [p.identifier, p]));
    const orders = Array.isArray(oai.prompt_order) ? oai.prompt_order : [];
    const activeOrderObj =
      orders.find(o => Number(o?.character_id) === 100001) ||
      orders.find(o => Number(o?.character_id) === 100000) ||
      orders[0];
    const orderList = Array.isArray(activeOrderObj?.order) ? activeOrderObj.order : [];

    if (orderList.length) {
      return orderList
        .filter(e => e && e.enabled !== false)
        .map(e => byId.get(e.identifier))
        .filter(p => p && !p.marker && String(p.content || '').trim().length > 0);
    }

    return oai.prompts.filter(
      p => p && !p.marker && p.enabled !== false && String(p.content || '').trim().length > 0
    );
  }

  function computeContextBreakdown() {
    const ctx = getCtx();
    const max = Math.max(1, getActiveMaxContext());

    // 1. System / Preset prompts
    const enabledPrompts = getEnabledPresetPromptsList();
    const systemTokens = enabledPrompts.reduce((sum, p) => sum + estimateTokens(p.content || ''), 0);

    // 2. Character Card
    const ch = ctx.characters?.[ctx.characterId];
    const d = ch?.data || {};
    const cardParts = [
      ch?.description || d.description || '',
      ch?.personality || d.personality || '',
      ch?.scenario || d.scenario || '',
      ch?.mes_example || d.mes_example || '',
      d.system_prompt || '',
      d.post_history_instructions || '',
    ].filter(Boolean);
    const cardTokens = cardParts.reduce((sum, t) => sum + estimateTokens(t), 0);

    // 3. Persona
    const activeAvatar =
      ctx.userAvatar ||
      document.querySelector('#user_avatar_block .avatar-container.selected')?.getAttribute('data-avatar-id') ||
      '';
    const personaDesc = ctx.powerUserSettings?.persona_descriptions?.[activeAvatar]?.description || '';
    const personaTokens = estimateTokens(personaDesc);

    // 4. Summary & Author's Note
    const sumState = getChatSummaryState();
    const sumText = sumState.injectMode !== 'off' ? (sumState.text || '') : '';
    const anText = ctx.chatMetadata?.note_prompt || '';
    const notesTokens = estimateTokens(sumText) + estimateTokens(anText);

    // 5. Chat History (visible messages only)
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    const chatTokens = chat
      .filter(m => m && !m.is_system)
      .reduce((sum, m) => sum + estimateTokens(m.mes || ''), 0);

    const knownTotal = systemTokens + cardTokens + personaTokens + notesTokens + chatTokens;

    // 6. Lorebooks / WI / Overhead (derived from exact prompt if captured)
    const loreTokens = ctxState.isExact
      ? Math.max(0, ctxState.usedTokens - knownTotal)
      : 0;

    const totalUsed = ctxState.isExact ? Math.max(ctxState.usedTokens, knownTotal) : knownTotal;
    const freeTokens = Math.max(0, max - totalUsed);

    const segments = [
      { id: 'system', label: 'System / Preset', tokens: systemTokens, color: '#60a5fa' },
      { id: 'card', label: 'Character Card', tokens: cardTokens, color: '#c084fc' },
      { id: 'persona', label: 'Persona', tokens: personaTokens, color: '#f472b6' },
      { id: 'lore', label: 'Lorebooks / WI', tokens: loreTokens, color: '#34d399' },
      { id: 'notes', label: "Summary & AN", tokens: notesTokens, color: '#fbbf24' },
      { id: 'chat', label: 'Chat History', tokens: chatTokens, color: '#fb923c' },
    ];

    return { max, totalUsed, freeTokens, segments };
  }

  const SIM_STOPWORDS = new Set([
    'the','and','for','that','with','this','from','your','you','are','not','but','have','will','can','all','any',
    'into','only','must','should','always','never','they','them','their','there','when','what','where','which',
    'who','how','about','more','some','such','than','then','also','just','like','make','use','using','char','user',
  ]);

  function buildSimilarityProfile(text) {
    const cleaned = String(text || '')
      .toLowerCase()
      .replace(/\{\{[^}]+\}\}/g, ' ')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const rawWords = cleaned.split(' ').filter(w => w.length >= 3 && !SIM_STOPWORDS.has(w));
    const wordSet = new Set(rawWords);
    const bigrams = new Set();
    for (let i = 0; i < rawWords.length - 1; i++) {
      bigrams.add(`${rawWords[i]} ${rawWords[i + 1]}`);
    }
    return { wordSet, bigrams, count: rawWords.length };
  }

  function computePromptSimilarity(profA, profB) {
    if (profA.count < 5 || profB.count < 5) return 0;

    let wordInter = 0;
    const [smallerW, largerW] = profA.wordSet.size <= profB.wordSet.size
      ? [profA.wordSet, profB.wordSet]
      : [profB.wordSet, profA.wordSet];
    for (const w of smallerW) {
      if (largerW.has(w)) wordInter++;
    }
    const wordUnion = profA.wordSet.size + profB.wordSet.size - wordInter;
    const wordJaccard = wordUnion > 0 ? wordInter / wordUnion : 0;
    const wordOverlap = smallerW.size > 0 ? wordInter / smallerW.size : 0;

    let biInter = 0;
    if (profA.bigrams.size > 0 && profB.bigrams.size > 0) {
      const [smallB, largeB] = profA.bigrams.size <= profB.bigrams.size
        ? [profA.bigrams, profB.bigrams]
        : [profB.bigrams, profA.bigrams];
      for (const b of smallB) {
        if (largeB.has(b)) biInter++;
      }
    }
    const minBi = Math.min(profA.bigrams.size, profB.bigrams.size);
    const biOverlap = minBi > 0 ? biInter / minBi : 0;

    // Blend Jaccard + containment overlap so both near-dupes and subset-dupes are caught
    return Math.max(wordJaccard, wordOverlap * 0.65 + biOverlap * 0.35);
  }

  function detectSimilarPrompts(threshold = 0.45) {
    const prompts = getEnabledPresetPromptsList()
      .filter(p => String(p.content || '').trim().length >= 40)
      .map(p => ({
        prompt: p,
        name: String(p.name || p.identifier || 'Unnamed Prompt').trim(),
        preview: stripPreview(p.content || '').slice(0, 75),
        tokens: estimateTokens(p.content || ''),
        profile: buildSimilarityProfile(p.content || ''),
      }))
      .filter(item => item.profile.count >= 6);

    const matches = [];
    for (let i = 0; i < prompts.length; i++) {
      for (let j = i + 1; j < prompts.length; j++) {
        const score = computePromptSimilarity(prompts[i].profile, prompts[j].profile);
        if (score >= threshold) {
          matches.push({
            a: prompts[i],
            b: prompts[j],
            pct: Math.min(100, Math.round(score * 100)),
          });
        }
      }
    }

    matches.sort((x, y) => y.pct - x.pct);
    return matches.slice(0, 12);
  }

  // === 7. Context & Cache Analyzer Popover (Tap-to-Fix + Mobile-Wrapped) ===
  function renderCachePopover() {
    const pop = document.getElementById('td-popover');
    if (!pop) return;

    const max = Math.max(1, getActiveMaxContext());
    const used = Math.max(0, ctxState.usedTokens);
    const pct = Math.min(100, Math.round((used / max) * 100));
    const a = cacheState.analysis;
    const provider = cacheState.providerUsage || extractProviderCacheUsage();
    const ttl = getTtlStatus();
    const blocks = cacheState.currPrompt || [];
    const breakdown = computeContextBreakdown();
    const similarPrompts = detectSimilarPrompts(0.45);

    const fillClass = pct >= 90 ? 'danger' : pct >= 75 ? 'warn' : '';

    let analysisHtml = `
      <div class="td-pop-empty" style="padding:10px 8px;">
        No prompt captured yet in this chat.<br>Send a reply to inspect live cache breaks, or test below with the Simulator.
      </div>
    `;

    let fixesAccHtml = '';
    let diffAccHtml = '';

    if (a) {
      const pctText = a.cachedPct !== null ? `${a.cachedPct}%` : '—';

      analysisHtml = `
        <div class="td-cache-card ${a.status}">
          <div class="td-cache-card-top">
            <span class="td-cache-badge ${a.status}">${escapeHtml(a.label)}</span>
            <span class="td-cache-score">${pctText} prefix</span>
          </div>
          <div class="td-cache-desc">${escapeHtml(a.summary)}</div>
          <div class="td-cache-stats">
            <span>Blocks matched: <b>${a.matchedBlocks}/${a.totalBlocks}</b></span>
            <span>Reusable: <b>~${formatTokens(a.reusableTokens)}</b></span>
          </div>
        </div>
      `;

      if ((a.fixes || []).length) {
        fixesAccHtml = `
          <div class="td-acc" id="td-cache-fix-acc" style="flex-shrink:0;">
            <button type="button" class="td-acc-head" id="td-cache-fix-toggle">
              <span class="td-acc-head-left">
                <span class="td-acc-caret">▶</span>
                <span>How to Fix (${a.fixes.length})</span>
              </span>
            </button>
            <div class="td-acc-body">
              <div class="td-fix-list">
                ${a.fixes.map(f => `<div class="td-fix-item">• ${escapeHtml(f)}</div>`).join('')}
              </div>
            </div>
          </div>
        `;
      }

      if (a.breakIdx >= 0 && a.diff) {
        diffAccHtml = `
          <div class="td-acc" id="td-cache-diff-acc" style="flex-shrink:0;">
            <button type="button" class="td-acc-head" id="td-cache-diff-toggle">
              <span class="td-acc-head-left">
                <span class="td-acc-caret">▶</span>
                <span>First Breakpoint · #${a.breakIdx} (${escapeHtml(a.breakRole)})</span>
              </span>
            </button>
            <div class="td-acc-body">
              <div class="td-diff-box">
                <div class="td-diff-row">
                  <span class="td-diff-tag old">Before</span>
                  <div class="td-diff-text">${escapeHtml(a.diff.before)}</div>
                </div>
                <div class="td-diff-row">
                  <span class="td-diff-tag new">After</span>
                  <div class="td-diff-text">${escapeHtml(a.diff.after)}</div>
                </div>
                <button type="button" class="td-btn done" id="td-jump-break-btn" style="width:100%;margin-top:2px;">
                  ↗ Open Source to Fix
                </button>
              </div>
            </div>
          </div>
        `;
      }
    }

    const providerHtml = provider
      ? `
        <div class="td-toggle-row" style="flex-shrink:0;">
          <div class="td-pop-text">
            <div class="td-pop-title" style="font-size:12px;">Provider Reported Cache</div>
            <div class="td-pop-sub" style="font-size:10.5px;">
              Read: ${formatTokens(provider.cached)}
              ${provider.created !== null ? ` · Written: ${formatTokens(provider.created)}` : ''}
              ${provider.promptTokens ? ` · Prompt: ${formatTokens(provider.promptTokens)}` : ''}
            </div>
          </div>
        </div>
      `
      : '';

    const blockListHtml = blocks.length
      ? `
        <div class="td-acc" id="td-cache-blocks-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-cache-blocks-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Prompt Blocks (${blocks.length})</span>
            </span>
            <span class="td-pop-count">${cacheState.capturedAt || ''}</span>
          </button>
          <div class="td-acc-body" style="max-height:170px;overflow-y:auto;">
            ${blocks.map((b, i) => {
              const isBreak = a && a.breakIdx === i;
              const isMatched = a && (a.breakIdx === -1 || i < a.breakIdx);
              const marker = isBreak ? 'break' : isMatched ? 'ok' : 'after';
              return `
                <button type="button" class="td-block-row ${marker}" data-bidx="${i}" title="Tap to jump to this block's source">
                  <span class="td-block-idx">#${i}</span>
                  <span class="td-block-role">${escapeHtml(b.role)}</span>
                  <span class="td-block-prev">${escapeHtml(stripPreview(b.content).slice(0, 72) || '(empty)')}</span>
                  <span class="td-block-tok">${formatTokens(b.tokens)}</span>
                  <span class="td-block-go">↗</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    pop.innerHTML = `
      <div class="td-pop-header">
        <span class="td-pop-heading">Context & Cache Analyzer</span>
        <button type="button" class="td-btn" id="td-cache-reset" style="padding:3px 8px;font-size:10.5px;">Reset</button>
      </div>
      <div class="td-pop-body">
        <div class="td-field-block" style="flex-shrink:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="td-field-label">Context Breakdown (${ctxState.isExact ? 'Last Prompt' : 'Estimated'})</span>
            <span style="font-size:11.5px;font-weight:600;color:var(--td-text);flex-shrink:0;">${ctxState.isExact ? '' : '~'}${formatTokens(used)} / ${formatTokens(max)} (${pct}%)</span>
          </div>
          <div class="td-bd-bar">
            ${breakdown.segments.map(seg => {
              const w = Math.min(100, (seg.tokens / breakdown.max) * 100);
              return w > 0.2 ? `<div class="td-bd-seg" style="width:${w.toFixed(2)}%;background:${seg.color};" title="${escapeHtml(seg.label)}: ~${formatTokens(seg.tokens)}"></div>` : '';
            }).join('')}
          </div>
          <div class="td-bd-grid">
            ${breakdown.segments.map(seg => {
              const spct = Math.round((seg.tokens / breakdown.max) * 100);
              return `
                <div class="td-bd-row">
                  <span class="td-bd-dot" style="background:${seg.color};"></span>
                  <span class="td-bd-lbl">${escapeHtml(seg.label)}</span>
                  <span class="td-bd-val">${formatTokens(seg.tokens)} <span class="td-bd-pct">(${spct}%)</span></span>
                </div>
              `;
            }).join('')}
            <div class="td-bd-row">
              <span class="td-bd-dot" style="background:rgba(255,255,255,0.2);"></span>
              <span class="td-bd-lbl">Free Space</span>
              <span class="td-bd-val">${formatTokens(breakdown.freeTokens)} <span class="td-bd-pct">(${Math.round((breakdown.freeTokens / breakdown.max) * 100)}%)</span></span>
            </div>
          </div>
        </div>

        <div class="td-acc" id="td-sim-prompts-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-sim-prompts-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Similar / Duplicate Prompts</span>
            </span>
            <span class="td-pop-count" style="${similarPrompts.length ? 'background:rgba(245,158,11,0.22);color:#fcd34d;' : ''}">${similarPrompts.length ? `${similarPrompts.length} found` : 'Clean'}</span>
          </button>
          <div class="td-acc-body" style="max-height:185px;overflow-y:auto;">
            ${
              similarPrompts.length === 0
                ? `<div class="td-pop-empty" style="padding:8px;">No overlapping enabled prompts detected (≥45% similarity).</div>`
                : similarPrompts.map((m, idx) => `
                    <div class="td-dup-card">
                      <div class="td-dup-head">
                        <span class="td-dup-badge ${m.pct >= 70 ? 'high' : 'mid'}">${m.pct}% similar</span>
                        <span style="font-size:10px;color:var(--td-muted);">~${formatTokens(m.a.tokens + m.b.tokens)} tok combined</span>
                      </div>
                      <div class="td-dup-pair">
                        <button type="button" class="td-dup-link" data-dup-idx="${idx}" data-side="a" title="Open in Prompt Manager">
                          <span class="td-dup-name">${escapeHtml(m.a.name)}</span>
                          <span class="td-block-go">↗</span>
                        </button>
                        <button type="button" class="td-dup-link" data-dup-idx="${idx}" data-side="b" title="Open in Prompt Manager">
                          <span class="td-dup-name">${escapeHtml(m.b.name)}</span>
                          <span class="td-block-go">↗</span>
                        </button>
                      </div>
                    </div>
                  `).join('')
            }
          </div>
        </div>

        <div class="td-warm-row" style="flex-shrink:0;">
          <div class="td-pop-text">
            <div class="td-pop-title" style="font-size:12px;">Cache Warmer</div>
            <div class="td-pop-sub" id="td-ttl-text" style="font-size:10.5px;${ttl.cold ? 'color:#fcd34d;' : ''}">${escapeHtml(ttl.text)}</div>
          </div>
          <button type="button" class="td-btn done" id="td-warm-btn" style="padding:5px 10px;font-size:11px;flex-shrink:0;" title="Sends a 1-token quiet ping to refresh provider cache TTL (counts as 1 API request)">
            🔥 Warm (1 tok)
          </button>
        </div>

        ${analysisHtml}
        ${fixesAccHtml}
        ${diffAccHtml}
        ${providerHtml}

        <div class="td-acc" id="td-sim-acc" style="flex-shrink:0;">
          <button type="button" class="td-acc-head" id="td-sim-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret">▶</span>
              <span>Cache Simulator (0 API cost)</span>
            </span>
          </button>
          <div class="td-acc-body" id="td-sim-body">
            <div class="td-param-grid">
              <div class="td-field-block">
                <span class="td-field-label">Scenario</span>
                <select class="td-select" id="td-sim-scenario">
                  <option value="next_turn">Next Turn (Append)</option>
                  <option value="inject_depth1">Lore / AN at Depth 1</option>
                  <option value="inject_depth4">Lore / AN at Depth 4</option>
                  <option value="inject_top">Lore / Summary at Top</option>
                  <option value="edit_mid">Edit Mid-Chat Msg</option>
                </select>
              </div>
              <div class="td-field-block">
                <span class="td-field-label">Added Tokens</span>
                <input type="number" min="50" step="50" class="td-num-input" id="td-sim-tokens" value="350">
              </div>
            </div>
            <div id="td-sim-output"></div>
          </div>
        </div>

        ${blockListHtml}

        <div class="td-cache-note" style="flex-shrink:0;">
          <b>Note:</b> If <b>Squash System Messages</b> is enabled in your preset or a break comes from a dynamic/unresolved <code>{{macro}}</code>, multiple prompts merge into one block so Tap-to-Fix may not pinpoint the single entry—it will open <b>Prompt Manager</b> or <b>Quick Lore</b> instead.
        </div>
      </div>
    `;

    document.getElementById('td-cache-reset')?.addEventListener('click', () => {
      resetCacheSession();
      notify('Cache analyzer baseline cleared.', 'Cache Analyzer', 'info');
    });

    document.getElementById('td-sim-prompts-toggle')?.addEventListener('click', () => {
      document.getElementById('td-sim-prompts-acc')?.classList.toggle('open');
    });

    pop.querySelectorAll('.td-dup-link[data-dup-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.dupIdx, 10);
        const side = btn.dataset.side;
        const match = similarPrompts[idx];
        if (match && match[side]?.prompt) {
          openPromptManagerDrawer(match[side].prompt);
        }
      });
    });

    document.getElementById('td-warm-btn')?.addEventListener('click', (e) => {
      warmPromptCache(e.currentTarget);
    });

    document.getElementById('td-cache-fix-toggle')?.addEventListener('click', () => {
      document.getElementById('td-cache-fix-acc')?.classList.toggle('open');
    });

    document.getElementById('td-cache-diff-toggle')?.addEventListener('click', () => {
      document.getElementById('td-cache-diff-acc')?.classList.toggle('open');
    });

    document.getElementById('td-jump-break-btn')?.addEventListener('click', () => {
      if (a && a.breakIdx >= 0 && blocks[a.breakIdx]) {
        jumpToBlockSource(blocks[a.breakIdx], a.status);
      }
    });

    document.getElementById('td-cache-blocks-toggle')?.addEventListener('click', () => {
      document.getElementById('td-cache-blocks-acc')?.classList.toggle('open');
    });

    pop.querySelectorAll('.td-block-row[data-bidx]').forEach(row => {
      row.addEventListener('click', () => {
        const idx = parseInt(row.dataset.bidx, 10);
        if (!Number.isNaN(idx) && blocks[idx]) {
          const isBreakRow = a && a.breakIdx === idx;
          jumpToBlockSource(blocks[idx], isBreakRow ? a.status : null);
        }
      });
    });

    const simAcc = document.getElementById('td-sim-acc');
    const simScenario = document.getElementById('td-sim-scenario');
    const simTokens = document.getElementById('td-sim-tokens');
    const simOutput = document.getElementById('td-sim-output');

    const drawSim = () => {
      if (!simOutput) return;
      const res = runCacheSimulation(simScenario.value, parseInt(simTokens.value, 10) || 350);
      simOutput.innerHTML = `
        <div class="td-sim-result ${res.level}">
          <div class="td-cache-card-top">
            <span class="td-cache-badge ${res.level}">Projected Hit: ${res.hitPct}%</span>
            <span style="font-size:10.5px;color:var(--td-muted);">~${res.turnsUntilCutoff} turns to cutoff</span>
          </div>
          <div class="td-cache-desc">${escapeHtml(res.note)}</div>
          <div class="td-cache-stats">
            <span>Cached: <b>~${formatTokens(res.reused)}</b></span>
            <span>Re-processed: <b>~${formatTokens(res.reprocessed)}</b></span>
          </div>
        </div>
      `;
    };

    document.getElementById('td-sim-toggle')?.addEventListener('click', () => {
      simAcc?.classList.toggle('open');
      if (simAcc?.classList.contains('open')) drawSim();
    });

    simScenario?.addEventListener('change', drawSim);
    simTokens?.addEventListener('input', drawSim);

    clearInterval(ttlTimerHandle);
    ttlTimerHandle = setInterval(() => {
      if (activePopover !== 'cache') {
        clearInterval(ttlTimerHandle);
        return;
      }
      const el = document.getElementById('td-ttl-text');
      if (!el) return;
      const t = getTtlStatus();
      el.textContent = t.text;
      el.style.color = t.cold ? '#fcd34d' : '';
    }, 1000);
  }

  // === 8. Chat Options & Tools Popover ===
  function renderToolsPopover() {
    const pop = document.getElementById('td-popover');
    const cfg = getConfig();

    pop.innerHTML = `
      <div class="td-pop-header">
        <span class="td-pop-heading">Chat Options</span>
      </div>
      <div class="td-pop-body" id="td-tools-body">
        <div class="td-pop-grid" style="flex-shrink:0;">
          <button type="button" class="td-pop-mini-btn" id="td-opt-an"><i class="fa-solid fa-note-sticky"></i> Author's Note</button>
          <button type="button" class="td-pop-mini-btn" id="td-opt-chats"><i class="fa-solid fa-clock-rotate-left"></i> Manage Chats</button>
          <button type="button" class="td-pop-mini-btn" id="td-opt-new"><i class="fa-solid fa-plus"></i> New Chat</button>
          <button type="button" class="td-pop-mini-btn" id="td-opt-del"><i class="fa-solid fa-trash-can"></i> Delete Mode</button>
        </div>

        <button type="button" class="td-pop-mini-btn" id="td-opt-nav" style="width:100%;flex-shrink:0;">
          <i class="fa-solid fa-list-ul"></i> Message Navigator & Search
        </button>

        <div class="td-toggle-row" style="flex-shrink:0;">
          <div class="td-pop-text">
            <div class="td-pop-title" style="font-size:12px;">Context Progress Bar</div>
            <div class="td-pop-sub" style="font-size:10.5px;">Preset-aware token bar above dock</div>
          </div>
          <label class="td-switch">
            <input type="checkbox" class="td-ctxbar-cb" ${cfg.contextBarEnabled ? 'checked' : ''}>
            <span class="td-slider"></span>
          </label>
        </div>

        <div class="td-toggle-row" style="flex-shrink:0;">
          <div class="td-pop-text">
            <div class="td-pop-title" style="font-size:12px;">Auto-Close Markdown</div>
            <div class="td-pop-sub" style="font-size:10.5px;">"", *, **, ***, (), [], {{}}, \`\`</div>
          </div>
          <label class="td-switch">
            <input type="checkbox" class="td-autoclose-cb" ${cfg.autocloseEnabled ? 'checked' : ''}>
            <span class="td-slider"></span>
          </label>
        </div>

        <div class="td-toggle-row" style="flex-shrink:0;">
          <div class="td-pop-text">
            <div class="td-pop-title" style="font-size:12px;">Auto-Draft Saver</div>
            <div class="td-pop-sub" style="font-size:10.5px;">Save unfinished replies per chat</div>
          </div>
          <label class="td-switch">
            <input type="checkbox" class="td-autodraft-cb" ${cfg.autoDraftEnabled ? 'checked' : ''}>
            <span class="td-slider"></span>
          </label>
        </div>

        <button type="button" class="td-pop-mini-btn" id="td-opt-customize" style="width:100%;flex-shrink:0;">
          <i class="fa-solid fa-sliders"></i> Customize TypeDeck Icons
        </button>

        <div style="text-align:center;margin-top:2px;font-size:10.5px;color:var(--td-muted);flex-shrink:0;">
          TypeDeck · <a href="https://github.com/rottenpalate/rail-1" target="_blank" rel="noopener noreferrer" style="color:var(--td-accent);text-decoration:none;font-weight:600;">by rottenpalate ↗</a>
        </div>
      </div>
    `;

    document.getElementById('td-opt-an').addEventListener('click', () => {
      closePopover();
      clickFirst(['#option_toggle_AN', '#authors_note_button']);
    });
    document.getElementById('td-opt-chats').addEventListener('click', () => {
      closePopover();
      clickFirst(['#option_select_chat']);
    });
    document.getElementById('td-opt-new').addEventListener('click', () => {
      closePopover();
      clickFirst(['#option_start_new_chat']);
    });
    document.getElementById('td-opt-del').addEventListener('click', () => {
      closePopover();
      clickFirst(['#option_delete_mes']);
    });
    document.getElementById('td-opt-nav').addEventListener('click', () => {
      openMessageNavigator();
    });
    document.getElementById('td-opt-customize').addEventListener('click', () => {
      openCustomizeModal();
    });

    pop.querySelector('.td-ctxbar-cb').addEventListener('change', (e) => {
      const curr = getConfig();
      curr.contextBarEnabled = e.target.checked;
      saveConfig(curr);
      syncSettingsToggles();
      renderContextBar();
    });

    pop.querySelector('.td-autoclose-cb').addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autocloseEnabled = e.target.checked;
      saveConfig(curr);
      syncSettingsToggles();
    });

    pop.querySelector('.td-autodraft-cb').addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autoDraftEnabled = e.target.checked;
      saveConfig(curr);
      syncSettingsToggles();
    });
  }

  // === Dock Icon Catalog ===
  const ICON_CATALOG = [
    {
      id: 'home',
      name: 'Home',
      desc: 'Close current chat and return to the home screen',
      icon: 'fa-solid fa-house',
      enabledByDefault: true,
      action: () => {
        closePopover();
        runSlash('/closechat', '#option_close_chat');
      },
    },
    {
      id: 'regenerate',
      name: 'Regenerate',
      desc: 'Regenerate the last assistant reply',
      icon: 'fa-solid fa-rotate-right',
      enabledByDefault: true,
      action: () => runSlash('/regen', '#option_regenerate'),
    },
    {
      id: 'continue',
      name: 'Continue',
      desc: 'Continue the last assistant reply (Preset or Custom prompt)',
      icon: 'fa-solid fa-arrow-turn-down',
      enabledByDefault: true,
      action: () => runContinueAction(),
    },
    {
      id: 'impersonate',
      name: 'Impersonate',
      desc: 'Generate a user draft for your persona (Preset or Custom prompt)',
      icon: 'fa-regular fa-comment-dots',
      enabledByDefault: false,
      action: () => runImpersonateAction(),
    },
    {
      id: 'character',
      name: 'Characters',
      desc: 'Quick-switch characters with search & avatars',
      icon: 'fa-solid fa-users',
      enabledByDefault: true,
      action: () => togglePopover('character'),
    },
    {
      id: 'persona',
      name: 'Persona',
      desc: 'Quick-switch personas with search & avatars',
      icon: 'fa-regular fa-circle-user',
      enabledByDefault: true,
      action: () => togglePopover('persona'),
    },
    {
      id: 'connections',
      name: 'Connections',
      desc: 'Quick-switch Connection Manager profiles',
      icon: 'fa-solid fa-link',
      enabledByDefault: true,
      action: () => togglePopover('connections'),
    },
    {
      id: 'worldinfo',
      name: 'Lorebooks',
      desc: 'Quick Lore: char, persona, chat, global & entry toggles',
      icon: 'fa-solid fa-layer-group',
      enabledByDefault: true,
      action: () => togglePopover('worldinfo'),
    },
    {
      id: 'presets',
      name: 'Prompt & Preset',
      desc: 'Quick preset, temp, context & prompt toggles',
      icon: 'fa-solid fa-sliders',
      enabledByDefault: true,
      action: () => togglePopover('presets'),
    },
    {
      id: 'summary',
      name: 'Chat Summary & Auto-Hide',
      desc: 'Summarize message ranges & auto-hide older messages before hitting context cap',
      icon: 'fa-solid fa-scroll',
      enabledByDefault: true,
      action: () => togglePopover('summary'),
    },
    {
      id: 'cache',
      name: 'Cache Analyzer',
      desc: 'Inspect context usage, cache breaks, Tap-to-Fix, warmer & simulator',
      icon: 'fa-solid fa-bolt',
      enabledByDefault: true,
      action: () => togglePopover('cache'),
    },
    {
      id: 'navigator',
      name: 'Message Navigator',
      desc: 'Browse, search & jump to any message in the current chat',
      icon: 'fa-solid fa-list-ul',
      enabledByDefault: true,
      action: () => openMessageNavigator(),
    },
    {
      id: 'tools',
      name: 'Chat Options',
      desc: 'Author’s Note, Manage Chats, Context Bar, Auto-Close & Dock Settings',
      icon: 'fa-solid fa-wrench',
      enabledByDefault: true,
      action: () => togglePopover('tools'),
    },
    {
      id: 'jump_top',
      name: 'Jump to Top',
      desc: 'Scroll immediately to the first message',
      icon: 'fa-solid fa-angles-up',
      enabledByDefault: true,
      action: () => {
        const chat = document.getElementById('chat');
        if (chat) chat.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'scroll_bottom',
      name: 'Jump to Bottom',
      desc: 'Scroll immediately to the latest message',
      icon: 'fa-solid fa-angles-down',
      enabledByDefault: true,
      action: () => {
        const chat = document.getElementById('chat');
        if (chat) chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
      },
    },
  ];

  function renderDock() {
    const container = document.getElementById('td-dock-icons');
    if (!container) return;

    const cfg = getConfig();
    const byId = Object.fromEntries(ICON_CATALOG.map(i => [i.id, i]));
    container.innerHTML = '';

    for (const id of cfg.order) {
      const item = byId[id];
      if (!item || !cfg.enabled[id]) continue;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `td-icon-btn ${activePopover === id ? 'active' : ''}`;
      btn.dataset.id = id;
      btn.title = item.name;
      btn.innerHTML = `<i class="${item.icon}"></i>`;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        item.action();
      });
      container.appendChild(btn);
    }

    updateSummaryBadge(false);
  }

  function renderModalList(filterText = '') {
    const listEl = document.getElementById('td-list');
    if (!listEl) return;

    const cfg = getConfig();
    const byId = Object.fromEntries(ICON_CATALOG.map(i => [i.id, i]));
    const q = filterText.trim().toLowerCase();
    listEl.innerHTML = '';

    cfg.order.forEach((id, index) => {
      const item = byId[id];
      if (!item) return;
      if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) return;

      const row = document.createElement('div');
      row.className = 'td-item';
      row.innerHTML = `
        <div class="td-order-btns">
          <button type="button" class="td-move-btn td-up" title="Move up">▲</button>
          <button type="button" class="td-move-btn td-down" title="Move down">▼</button>
        </div>
        <div class="td-item-icon"><i class="${item.icon}"></i></div>
        <div class="td-item-info">
          <div class="td-item-name">${item.name}</div>
          <div class="td-item-desc">${item.desc}</div>
        </div>
        <label class="td-switch">
          <input type="checkbox" ${cfg.enabled[id] ? 'checked' : ''}>
          <span class="td-slider"></span>
        </label>
      `;

      row.querySelector('.td-up').addEventListener('click', () => {
        if (index === 0) return;
        [cfg.order[index - 1], cfg.order[index]] = [cfg.order[index], cfg.order[index - 1]];
        saveConfig(cfg);
        renderDock();
        renderModalList(document.getElementById('td-search')?.value || '');
      });

      row.querySelector('.td-down').addEventListener('click', () => {
        if (index === cfg.order.length - 1) return;
        [cfg.order[index + 1], cfg.order[index]] = [cfg.order[index], cfg.order[index + 1]];
        saveConfig(cfg);
        renderDock();
        renderModalList(document.getElementById('td-search')?.value || '');
      });

      row.querySelector('input[type="checkbox"]').addEventListener('change', (e) => {
        cfg.enabled[id] = e.target.checked;
        saveConfig(cfg);
        renderDock();
      });

      listEl.appendChild(row);
    });
  }

  // Register inside SillyTavern's native Extensions Settings panel
  function mountExtensionSettings() {
    if (document.getElementById('td-ext-settings')) return;
    const host = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (!host) return;

    const cfg = getConfig();
    const panel = document.createElement('div');
    panel.id = 'td-ext-settings';
    panel.className = 'inline-drawer';
    panel.innerHTML = `
      <div class="inline-drawer-toggle inline-drawer-header">
        <b>TypeDeck</b>
        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
      </div>
      <div class="inline-drawer-content" style="padding: 8px 4px; display: flex; flex-direction: column; gap: 8px;">
        <label class="checkbox_label" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input type="checkbox" class="td-ctxbar-cb" ${cfg.contextBarEnabled ? 'checked' : ''}>
          <span>Show Context Usage Progress Bar</span>
        </label>
        <label class="checkbox_label" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input type="checkbox" class="td-autoclose-cb" ${cfg.autocloseEnabled ? 'checked' : ''}>
          <span>Auto-Close Markdown ("", *, **, ***, (), [], {{}}, \`\`)</span>
        </label>
        <label class="checkbox_label" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input type="checkbox" class="td-autodraft-cb" ${cfg.autoDraftEnabled ? 'checked' : ''}>
          <span>Auto-Draft Saver (saves unfinished text per chat)</span>
        </label>
        <button type="button" class="menu_button" id="td-ext-open-modal" style="width:100%;justify-content:center;">
          <i class="fa-solid fa-sliders"></i>&nbsp; Customize TypeDeck Icons
        </button>
        <div style="text-align:center;font-size:11px;opacity:0.75;margin-top:2px;">
          Made by <a href="https://github.com/rottenpalate/rail-1" target="_blank" rel="noopener noreferrer" style="color:var(--SmartThemeQuoteColor, #e7e2d8);text-decoration:none;font-weight:600;">rottenpalate ↗</a>
        </div>
      </div>
    `;
    host.appendChild(panel);

    panel.querySelector('.td-ctxbar-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.contextBarEnabled = e.target.checked;
      saveConfig(curr);
      syncSettingsToggles();
      renderContextBar();
    });

    panel.querySelector('.td-autoclose-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autocloseEnabled = e.target.checked;
      saveConfig(curr);
      syncSettingsToggles();
    });

    panel.querySelector('.td-autodraft-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autoDraftEnabled = e.target.checked;
      saveConfig(curr);
      syncSettingsToggles();
    });

    document.getElementById('td-ext-open-modal')?.addEventListener('click', () => {
      openCustomizeModal();
    });
  }

  function mountUI() {
    if (document.getElementById('td-container')) return;

    const sendForm = document.getElementById('send_form');
    if (!sendForm) return;

    document.body.classList.add('td-active');

    const container = document.createElement('div');
    container.id = 'td-container';
    container.innerHTML = `
      <div id="td-popover"></div>
      <button type="button" id="td-ctx-bar" title="Open Context & Cache Analyzer">
        <div class="td-ctx-track"><div class="td-ctx-fill"></div></div>
        <div class="td-ctx-meta">
          <span class="td-ctx-text">~0 / 32.8k (0%)</span>
          <span class="td-ctx-cache-pill" style="display:none;"></span>
        </div>
      </button>
      <div id="td-dock">
        <div id="td-dock-icons"></div>
      </div>
    `;
    sendForm.parentNode.insertBefore(container, sendForm);

    document.getElementById('td-ctx-bar').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      togglePopover('cache');
    });

    // Customize Modal
    const backdrop = document.createElement('div');
    backdrop.id = 'td-modal-backdrop';
    backdrop.innerHTML = `
      <div id="td-modal">
        <div class="td-m-header">
          <div>
            <div class="td-m-title">Customize TypeDeck</div>
            <div class="td-m-sub">Reorder or toggle dock icons. Changes apply immediately.</div>
          </div>
          <button type="button" class="td-btn" id="td-x-btn" style="padding:4px 8px;">✕</button>
        </div>

        <div class="td-m-search-wrap">
          <input type="text" id="td-search" placeholder="Search icons...">
        </div>

        <div id="td-list"></div>

        <div class="td-m-footer">
          <button type="button" class="td-btn" id="td-reset-btn">↺ Reset icons</button>
          <button type="button" class="td-btn done" id="td-done-btn">Done</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    // Message Navigator Modal
    const navBackdrop = document.createElement('div');
    navBackdrop.id = 'td-nav-backdrop';
    navBackdrop.innerHTML = `
      <div id="td-nav-modal" role="dialog" aria-label="Message navigator">
        <div class="td-nav-header">
          <div>
            <div class="td-nav-title">Message navigator</div>
            <div class="td-nav-sub">0 of 0</div>
          </div>
          <button type="button" class="td-nav-btn td-nav-close" aria-label="Close">✕</button>
        </div>
        <div class="td-nav-search-wrap">
          <input type="search" class="td-nav-search" placeholder="Search text, name, or #id..." autocomplete="off">
        </div>
        <div class="td-nav-list"></div>
        <div class="td-nav-footer">
          <div class="td-nav-controls">
            <button type="button" class="td-nav-btn" data-act="first" title="First page">|&lt;</button>
            <button type="button" class="td-nav-btn" data-act="prev" title="Previous page">&lt;</button>
          </div>
          <span class="td-nav-page">0 of 0</span>
          <div class="td-nav-controls">
            <button type="button" class="td-nav-btn" data-act="next" title="Next page">&gt;</button>
            <button type="button" class="td-nav-btn" data-act="last" title="Last page">&gt;|</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(navBackdrop);

    const closeModal = () => backdrop.classList.remove('open');

    document.getElementById('td-x-btn').addEventListener('click', closeModal);
    document.getElementById('td-done-btn').addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    navBackdrop.addEventListener('click', (e) => {
      if (e.target === navBackdrop) closeMessageNavigator();
    });
    navBackdrop.querySelector('.td-nav-close').addEventListener('click', closeMessageNavigator);
    navBackdrop.querySelector('.td-nav-search').addEventListener('input', (e) => {
      navQuery = e.target.value;
      navPage = 1;
      renderNavigatorList();
    });
    navBackdrop.querySelector('[data-act="first"]').addEventListener('click', () => {
      navPage = 1;
      renderNavigatorList();
    });
    navBackdrop.querySelector('[data-act="prev"]').addEventListener('click', () => {
      navPage--;
      renderNavigatorList();
    });
    navBackdrop.querySelector('[data-act="next"]').addEventListener('click', () => {
      navPage++;
      renderNavigatorList();
    });
    navBackdrop.querySelector('[data-act="last"]').addEventListener('click', () => {
      const total = getNavFilteredMessages().length;
      navPage = Math.max(1, Math.ceil(total / NAV_PAGE_SIZE));
      renderNavigatorList();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMessageNavigator();
        closeModal();
        closePopover();
      }
    });

    document.addEventListener('click', (e) => {
      if (!activePopover) return;
      if (document.contains(e.target) && !container.contains(e.target)) {
        closePopover();
      }
    });

    document.getElementById('td-search').addEventListener('input', (e) => {
      renderModalList(e.target.value);
    });

    document.getElementById('td-reset-btn').addEventListener('click', () => {
      const fresh = getDefaultConfig();
      saveConfig(fresh);
      renderDock();
      syncSettingsToggles();
      renderContextBar();
      renderModalList(document.getElementById('td-search')?.value || '');
    });

    // Watch native preset / context inputs so the bar & Quick Preset react immediately
    document.getElementById('settings_preset_openai')?.addEventListener('change', () => {
      setTimeout(() => {
        renderContextBar();
        if (activePopover === 'presets') renderPresetPopover();
      }, 220);
    });
    document.getElementById('openai_max_context')?.addEventListener('change', () => {
      renderContextBar();
    });
    document.getElementById('openai_max_context')?.addEventListener('input', () => {
      renderContextBar();
    });

    renderDock();
    mountExtensionSettings();
    bindAutoclose();
    bindAutoDraft();
    syncSummaryInjection();
    refreshChatTokenEstimate();
    setTimeout(() => restoreCurrentDraft(true), 250);

    const ctx = getCtx();
    const events = ctx.eventTypes || ctx.event_types;
    if (ctx.eventSource && events) {
      ctx.eventSource.on(events.CHAT_CHANGED, () => {
        syncSummaryInjection();
        updateSummaryBadge(false);
        closeMessageNavigator();
        resetCacheSession();
        setTimeout(() => {
          restoreCurrentDraft(false);
          if (activePopover === 'presets') renderPresetPopover();
        }, 150);
      });
      if (events.SETTINGS_UPDATED) {
        ctx.eventSource.on(events.SETTINGS_UPDATED, () => {
          renderContextBar();
          if (activePopover === 'presets') renderPresetPopover();
        });
      }
      if (events.MESSAGE_SENT) {
        ctx.eventSource.on(events.MESSAGE_SENT, () => {
          clearCurrentDraft();
        });
      }
      ctx.eventSource.on(events.MESSAGE_RECEIVED, () => {
        const willAutoSum = shouldTriggerAutoSummary();
        updateSummaryBadge(true);
        cacheState.providerUsage = extractProviderCacheUsage();
        if (activePopover === 'cache') renderCachePopover();
        if (!willAutoSum) {
          setTimeout(() => checkAutoHideTrigger(), 600);
        }
      });
      ctx.eventSource.on(events.MESSAGE_DELETED, () => {
        updateSummaryBadge(false);
        refreshChatTokenEstimate();
      });
      if (events.CHAT_COMPLETION_PROMPT_READY) {
        ctx.eventSource.on(events.CHAT_COMPLETION_PROMPT_READY, (data) => {
          handlePromptReady(data);
        });
      }
    }
  }

  jQuery(() => {
    setTimeout(mountUI, 700);
  });
})();
