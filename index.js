(() => {
  const EXT_KEY = 'typedeck';
  const SUMMARY_PROMPT_KEY = 'td_chat_summary_prompt';
  const NAV_PAGE_SIZE = 10;
  const DEFAULT_SUM_INSTRUCTION =
    'Summarize the following roleplay excerpt into concise, factual third-person bullet points. Capture key plot events, location changes, character decisions, relationship shifts, and unresolved threads. Do not include meta commentary.';

  const AUTOCLOSE_PAIRS = {
    '"': '"',
    '*': '*',
    '(': ')',
    '[': ']',
    '`': '`',
  };
  const AUTOCLOSE_CLOSERS = new Set(Object.values(AUTOCLOSE_PAIRS));

  let activePopover = null;
  let wiModuleCache = null;
  let toastTimer = null;
  let autocloseBound = false;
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
      summaryRemindEvery: 20,
      summaryInstruction: DEFAULT_SUM_INSTRUCTION,
      autocloseEnabled: true,
      contextBarEnabled: true,
      autoSummarizeEnabled: false,
      autoSummarizeEvery: 20,
      autoHideEnabled: false,
      autoHideThresholdPct: 80,
      autoHideKeepLast: 10,
      autoHideSummarize: true,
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
    if (typeof cfg.summaryRemindEvery !== 'number') cfg.summaryRemindEvery = 20;
    if (!cfg.summaryInstruction) cfg.summaryInstruction = DEFAULT_SUM_INSTRUCTION;
    if (typeof cfg.autocloseEnabled !== 'boolean') cfg.autocloseEnabled = true;
    if (typeof cfg.contextBarEnabled !== 'boolean') cfg.contextBarEnabled = true;
    if (typeof cfg.autoSummarizeEnabled !== 'boolean') cfg.autoSummarizeEnabled = false;
    if (typeof cfg.autoSummarizeEvery !== 'number') cfg.autoSummarizeEvery = 20;
    if (typeof cfg.autoHideEnabled !== 'boolean') cfg.autoHideEnabled = false;
    if (typeof cfg.autoHideThresholdPct !== 'number') cfg.autoHideThresholdPct = 80;
    if (typeof cfg.autoHideKeepLast !== 'number') cfg.autoHideKeepLast = 10;
    if (typeof cfg.autoHideSummarize !== 'boolean') cfg.autoHideSummarize = true;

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

  async function generateSummaryForIndices(indices, instruction) {
    const ctx = getCtx();
    const chat = ctx.chat || [];
    const transcript = indices
      .map(idx => {
        const m = chat[idx];
        return `[#${idx + 1}] ${m?.name || (m?.is_user ? 'User' : 'Character')}: ${(m?.mes || '').trim()}`;
      })
      .join('\n\n');

    const firstNum = indices[0] + 1;
    const lastNum = indices[indices.length - 1] + 1;
    const prompt = `${instruction}\n\n---\nEXCERPT (Messages #${firstNum} to #${lastNum}):\n${transcript}`;

    let result = '';
    if (typeof ctx.generateRaw === 'function') {
      const out = await ctx.generateRaw({ prompt });
      result = typeof out === 'string' ? out : out?.text || '';
    } else if (typeof ctx.generateQuietPrompt === 'function') {
      result = await ctx.generateQuietPrompt(prompt, false, false);
    } else {
      throw new Error('No generation API available in this ST version.');
    }

    result = String(result || '').trim();
    if (!result) throw new Error('Model returned an empty summary.');
    return result;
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
        const instruction = cfg.summaryInstruction || DEFAULT_SUM_INSTRUCTION;
        const result = await generateSummaryForIndices(batch, instruction);
        const st = getChatSummaryState();
        const header = `[Messages #${firstNum}–#${lastNum}]`;
        const prev = (st.text || '').trim();
        const combined = prev ? `${prev}\n\n${header}\n${result}` : `${header}\n${result}`;
        await saveChatSummaryState({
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
    if (!cfg.autoHideEnabled || autoHideRunning) return;

    const max = Math.max(1, getActiveMaxContext());
    const pct = Math.round((ctxState.usedTokens / max) * 100);
    const threshold = Math.max(40, Math.min(98, Number(cfg.autoHideThresholdPct || 80)));

    if (pct >= threshold) {
      runBatchHide({ summarize: cfg.autoHideSummarize, silentIfNone: true });
    }
  }

  let autoSumRunning = false;

  async function runAutoSummarizeStep() {
    if (autoSumRunning || autoHideRunning) return;
    const cfg = getConfig();
    if (!cfg.autoSummarizeEnabled) return;

    const every = Math.max(2, Number(cfg.autoSummarizeEvery || 20));
    const ctx = getCtx();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    const total = chat.length;
    if (total === 0) return;

    const st = getChatSummaryState();
    const lastIdx = Number(st.lastIdx ?? -1);
    const startIdx = Math.max(0, lastIdx + 1);
    const unsummarized = total - startIdx;

    if (unsummarized < every) return;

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
      const instruction = cfg.summaryInstruction || DEFAULT_SUM_INSTRUCTION;
      const result = await generateSummaryForIndices(indices, instruction);
      const currSt = getChatSummaryState();
      const header = `[Messages #${firstNum}–#${lastNum}]`;
      const prev = (currSt.text || '').trim();
      const combined = prev ? `${prev}\n\n${header}\n${result}` : `${header}\n${result}`;

      await saveChatSummaryState({
        text: combined,
        lastIdx: Math.max(Number(currSt.lastIdx ?? -1), indices[indices.length - 1]),
      });
      notify(`Auto-summary saved (#${firstNum}–#${lastNum}).`, 'Auto-Summary', 'success');
      if (activePopover === 'summary') renderSummaryPopover();
    } catch (err) {
      notify(err?.message || 'Auto-summary failed.', 'Auto-Summary Error', 'error');
    } finally {
      autoSumRunning = false;
    }
  }

  // === Auto-Close Markdown (Mobile-Safe) ===
  function syncTextarea(el) {
    el.dispatchEvent(new Event('input', { bubbles: true }));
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

      if (start !== end && AUTOCLOSE_PAIRS[ch]) {
        e.preventDefault();
        const selected = val.slice(start, end);
        const close = AUTOCLOSE_PAIRS[ch];
        el.value = val.slice(0, start) + ch + selected + close + val.slice(end);
        el.setSelectionRange(start + 1, end + 1);
        syncTextarea(el);
        return;
      }

      if (ch === '*' && prev === '*' && next === '*') {
        e.preventDefault();
        el.value = val.slice(0, start) + '**' + val.slice(end);
        el.setSelectionRange(start + 1, start + 1);
        syncTextarea(el);
        return;
      }

      if (AUTOCLOSE_CLOSERS.has(ch) && next === ch && (!AUTOCLOSE_PAIRS[ch] || prev !== ch)) {
        e.preventDefault();
        el.setSelectionRange(start + 1, start + 1);
        return;
      }

      if (AUTOCLOSE_PAIRS[ch]) {
        e.preventDefault();
        const close = AUTOCLOSE_PAIRS[ch];
        el.value = val.slice(0, start) + ch + close + val.slice(end);
        el.setSelectionRange(start + 1, start + 1);
        syncTextarea(el);
      }
    });
  }

  function syncSettingsToggles() {
    const cfg = getConfig();
    document.querySelectorAll('.td-autoclose-cb').forEach(cb => {
      cb.checked = Boolean(cfg.autocloseEnabled);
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

    if (shouldToast && threshold > 0 && count > 0 && count >= threshold) {
      if (cfg.autoSummarizeEnabled) {
        runAutoSummarizeStep();
      } else if (count % threshold === 0) {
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
  function getConnectionProfiles() {
    const ctx = getCtx();
    const cm = ctx.extensionSettings?.connectionManager;
    const profiles = Array.isArray(cm?.profiles) ? cm.profiles : [];
    const selectedId = cm?.selectedProfile || document.getElementById('connection_profiles')?.value || '';

    if (profiles.length) {
      return profiles.map(pr => ({
        id: pr.id,
        name: pr.name || 'Unnamed Profile',
        subtitle: [pr.api || pr.mode, pr.model].filter(Boolean).join(' / ') || 'Connection profile',
        isActive: pr.id === selectedId,
      }));
    }

    const sel = document.getElementById('connection_profiles');
    if (sel) {
      return Array.from(sel.options)
        .filter(o => o.value)
        .map(o => ({
          id: o.value,
          name: o.textContent.trim(),
          subtitle: 'Connection profile',
          isActive: o.value === sel.value,
        }));
    }
    return [];
  }

  async function selectConnectionProfile(prof) {
    pushRecent('recentConnections', prof.id);
    const sel = document.getElementById('connection_profiles');
    if (sel) {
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
            No Connection Manager profiles found.<br><br>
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

  // === 5. Preset & Prompt Manager Popover ===
  function renderPresetPopover() {
    const pop = document.getElementById('td-popover');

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

    const drawPrompts = (q = '') => {
      const listEl = document.getElementById('td-pm-list');
      const countEl = document.getElementById('td-pm-count');
      if (!listEl) return;

      const items = Array.from(document.querySelectorAll('#completion_prompt_manager_list li.completion_prompt_manager_prompt'));
      const query = q.trim().toLowerCase();

      const parsed = items.map(li => {
        const nameEl = li.querySelector('.completion_prompt_manager_prompt_name a, .completion_prompt_manager_prompt_name');
        const toggleBtn = li.querySelector('.prompt-manager-toggle-action');
        const name = (nameEl?.textContent || '').trim();
        const isDisabled = li.classList.contains('completion_prompt_manager_prompt_disabled');
        return { name, toggleBtn, isDisabled, hasToggle: Boolean(toggleBtn) };
      }).filter(p => p.name && p.hasToggle && (!query || p.name.toLowerCase().includes(query)));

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
        row.querySelector('input').addEventListener('change', () => {
          p.toggleBtn.click();
        });
        listEl.appendChild(row);
      });
    };

    document.getElementById('td-pm-search').addEventListener('input', e => drawPrompts(e.target.value));
    drawPrompts('');
  }

  // === 6. Chat Summary & Auto-Hide Popover ===
  function renderSummaryPopover() {
    const pop = document.getElementById('td-popover');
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

    pop.innerHTML = `
      <div class="td-pop-header">
        <span class="td-pop-heading">Chat Summary & Auto-Hide</span>
        <span class="td-pop-count">${unsummarized} new / ${totalMsgs} total</span>
      </div>
      <div class="td-pop-body" id="td-sum-body">
        <div class="td-acc ${cfg.autoHideEnabled ? 'open' : ''}" id="td-ah-acc" style="flex-shrink:0;">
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

        <div class="td-acc" id="td-sum-prompt-acc" style="flex-shrink:0;overflow:visible;">
          <button type="button" class="td-acc-head" id="td-sum-prompt-toggle">
            <span class="td-acc-head-left">
              <span class="td-acc-caret" id="td-sum-prompt-caret">▶</span>
              <span>Custom Summary Prompt</span>
            </span>
          </button>
          <div id="td-sum-prompt-box" style="display:none;flex-direction:column;gap:6px;padding:6px 8px 8px 8px;border-top:1px solid var(--td-border-soft);">
            <textarea class="td-summary-area" id="td-sum-prompt-input" style="min-height:86px;" placeholder="Enter your custom summarization instructions...">${escapeHtml(cfg.summaryInstruction)}</textarea>
            <div style="display:flex;justify-content:space-between;gap:6px;">
              <button type="button" class="td-btn" id="td-sum-prompt-reset">Reset Default</button>
              <button type="button" class="td-btn done" id="td-sum-prompt-save">Save Prompt</button>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button type="button" class="td-btn done" id="td-sum-gen-append" style="flex:1;">✦ Summarize & Append</button>
          <button type="button" class="td-btn" id="td-sum-gen-replace">Replace</button>
        </div>

        <div class="td-field-block" style="flex-shrink:0;">
          <span class="td-field-label">Saved Summary (editable)</span>
          <textarea class="td-summary-area" id="td-sum-text" placeholder="Your chat summary will appear here...">${escapeHtml(st.text || '')}</textarea>
        </div>

        <div class="td-param-grid" style="flex-shrink:0;">
          <div class="td-field-block">
            <span class="td-field-label">Auto-Inject into Prompt</span>
            <select class="td-select" id="td-sum-inject">
              <option value="top" ${st.injectMode === 'top' ? 'selected' : ''}>System (Cache-friendly)</option>
              <option value="in_chat" ${st.injectMode === 'in_chat' ? 'selected' : ''}>In-Chat (Depth 4)</option>
              <option value="off" ${st.injectMode === 'off' ? 'selected' : ''}>Off (Notes Only)</option>
            </select>
          </div>
          <div class="td-field-block">
            <span class="td-field-label">Remind / Auto Every (0 = off)</span>
            <input type="number" min="0" step="5" class="td-num-input" id="td-sum-remind" value="${cfg.summaryRemindEvery}">
          </div>
        </div>

        <div class="td-toggle-row" style="flex-shrink:0;">
          <div class="td-pop-text">
            <div class="td-pop-title" style="font-size:12px;">Auto-Summarize (No Hide)</div>
            <div class="td-pop-sub" style="font-size:10.5px;">Auto-run when new msgs hit threshold above</div>
          </div>
          <label class="td-switch">
            <input type="checkbox" id="td-sum-auto-cb" ${cfg.autoSummarizeEnabled ? 'checked' : ''}>
            <span class="td-slider"></span>
          </label>
        </div>

        <div style="display:flex;justify-content:space-between;gap:6px;margin-top:2px;flex-shrink:0;">
          <button type="button" class="td-btn" id="td-sum-copy">Copy</button>
          <button type="button" class="td-btn" id="td-sum-save">Save Changes</button>
        </div>
      </div>
    `;

    // Auto-Hide Controls
    document.getElementById('td-ah-toggle')?.addEventListener('click', () => {
      document.getElementById('td-ah-acc')?.classList.toggle('open');
    });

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

    // Summary Controls
    const fromEl = document.getElementById('td-sum-from');
    const toEl = document.getElementById('td-sum-to');
    const textEl = document.getElementById('td-sum-text');
    const promptInput = document.getElementById('td-sum-prompt-input');
    const promptBox = document.getElementById('td-sum-prompt-box');
    const promptCaret = document.getElementById('td-sum-prompt-caret');

    document.getElementById('td-sum-prompt-toggle').addEventListener('click', () => {
      const isOpen = promptBox.style.display === 'flex';
      promptBox.style.display = isOpen ? 'none' : 'flex';
      promptCaret.style.transform = isOpen ? '' : 'rotate(90deg)';
    });

    document.getElementById('td-sum-prompt-save').addEventListener('click', () => {
      const val = promptInput.value.trim() || DEFAULT_SUM_INSTRUCTION;
      const curr = getConfig();
      curr.summaryInstruction = val;
      saveConfig(curr);
      notify('Custom summary prompt saved.', 'Chat Summary', 'success');
    });

    document.getElementById('td-sum-prompt-reset').addEventListener('click', () => {
      promptInput.value = DEFAULT_SUM_INSTRUCTION;
      const curr = getConfig();
      curr.summaryInstruction = DEFAULT_SUM_INSTRUCTION;
      saveConfig(curr);
      notify('Summary prompt reset to default.', 'Chat Summary', 'info');
    });

    document.getElementById('td-sum-q-since').addEventListener('click', () => {
      fromEl.value = defaultFrom;
      toEl.value = defaultTo;
    });
    document.getElementById('td-sum-q-last10').addEventListener('click', () => {
      fromEl.value = Math.max(1, defaultTo - 9);
      toEl.value = defaultTo;
    });
    document.getElementById('td-sum-q-all').addEventListener('click', () => {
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
        await saveChatSummaryState({ text: combined, lastIdx: Math.max(st.lastIdx ?? -1, t - 1) });
        notify(`Summarized messages #${f}–#${t}.`, 'Chat Summary', 'success');
        renderSummaryPopover();
      } catch (err) {
        notify(err.message || 'Failed to generate summary.', 'Summary Error', 'error');
        btnAppend.disabled = false;
        btnReplace.disabled = false;
        btnAppend.textContent = '✦ Summarize & Append';
      }
    };

    document.getElementById('td-sum-gen-append').addEventListener('click', () => runSummary('append'));
    document.getElementById('td-sum-gen-replace').addEventListener('click', () => runSummary('replace'));

    document.getElementById('td-sum-inject').addEventListener('change', async (e) => {
      await saveChatSummaryState({ injectMode: e.target.value, text: textEl.value });
      notify(`Summary injection set to: ${e.target.options[e.target.selectedIndex].text}`, 'Chat Summary', 'info');
    });

    document.getElementById('td-sum-remind').addEventListener('change', (e) => {
      const val = Math.max(0, parseInt(e.target.value, 10) || 0);
      const curr = getConfig();
      curr.summaryRemindEvery = val;
      saveConfig(curr);
      updateSummaryBadge(false);
    });

    document.getElementById('td-sum-auto-cb')?.addEventListener('change', (e) => {
      const curr = getConfig();
      curr.autoSummarizeEnabled = e.target.checked;
      saveConfig(curr);
      notify(
        curr.autoSummarizeEnabled
          ? `Auto-Summarize ON (every ${curr.summaryRemindEvery || 20} new msgs).`
          : 'Auto-Summarize OFF.',
        'Chat Summary',
        'info'
      );
    });

    document.getElementById('td-sum-save').addEventListener('click', async () => {
      await saveChatSummaryState({ text: textEl.value });
      notify('Summary saved.', 'Chat Summary', 'success');
    });

    document.getElementById('td-sum-copy').addEventListener('click', () => {
      navigator.clipboard?.writeText(textEl.value || '');
      notify('Summary copied to clipboard.', 'Chat Summary', 'info');
    });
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
            <span class="td-field-label">Context Spent (${ctxState.isExact ? 'Last Prompt' : 'Estimated'})</span>
            <span style="font-size:11.5px;font-weight:600;color:var(--td-text);flex-shrink:0;">${ctxState.isExact ? '' : '~'}${formatTokens(used)} / ${formatTokens(max)} (${pct}%)</span>
          </div>
          <div class="td-ctx-track" style="height:6px;">
            <div class="td-ctx-fill ${fillClass}" style="width:${pct}%;"></div>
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
            <div class="td-pop-sub" style="font-size:10.5px;">Auto-pair "", **, (), [], \`\`</div>
          </div>
          <label class="td-switch">
            <input type="checkbox" class="td-autoclose-cb" ${cfg.autocloseEnabled ? 'checked' : ''}>
            <span class="td-slider"></span>
          </label>
        </div>

        <button type="button" class="td-pop-mini-btn" id="td-opt-customize" style="width:100%;flex-shrink:0;">
          <i class="fa-solid fa-sliders"></i> Customize TypeDeck Icons
        </button>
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
      desc: 'Continue the last assistant reply',
      icon: 'fa-solid fa-arrow-turn-down',
      enabledByDefault: true,
      action: () => runSlash('/continue', '#option_continue'),
    },
    {
      id: 'impersonate',
      name: 'Impersonate',
      desc: 'Generate a user draft for your persona',
      icon: 'fa-regular fa-comment-dots',
      enabledByDefault: false,
      action: () => runSlash('/impersonate', '#option_impersonate'),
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
          <span>Auto-Close Markdown ("", **, (), [], \`\`)</span>
        </label>
        <button type="button" class="menu_button" id="td-ext-open-modal" style="width:100%;justify-content:center;">
          <i class="fa-solid fa-sliders"></i>&nbsp; Customize TypeDeck Icons
        </button>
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

    // Watch native preset / context inputs so the bar reacts immediately
    document.getElementById('settings_preset_openai')?.addEventListener('change', () => {
      setTimeout(() => renderContextBar(), 200);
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
    syncSummaryInjection();
    refreshChatTokenEstimate();

    const ctx = getCtx();
    const events = ctx.eventTypes || ctx.event_types;
    if (ctx.eventSource && events) {
      ctx.eventSource.on(events.CHAT_CHANGED, () => {
        syncSummaryInjection();
        updateSummaryBadge(false);
        closeMessageNavigator();
        resetCacheSession();
      });
      ctx.eventSource.on(events.MESSAGE_RECEIVED, () => {
        const currCfg = getConfig();
        const willAutoSum = currCfg.autoSummarizeEnabled && getUnsummarizedCount() >= Number(currCfg.summaryRemindEvery || 0) && Number(currCfg.summaryRemindEvery || 0) > 0;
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
