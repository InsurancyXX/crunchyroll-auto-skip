(() => {
  const KEYS = {
    intro: "skipIntroEnabled",
    credits: "skipCreditsEnabled",
    recap: "skipRecapEnabled",
  };

  const SKIP_STRINGS = {
    intro: [
      "Skip Intro",
      "Opening überspringen",
      "Salta intro",
      "Passer l'intro",
      "Saltar intro",
      "Omitir intro",
      "Pular introdução",
      "Пропустить вступление",
      "Pomiń czołówkę",
      "تخطي المقدمة",
      "परिचय छोड़ें",
      "Lewati Intro",
      "ข้ามอินโทร",
      "跳過片頭",
      "인트로 건너뛰기",
    ],
    recap: [
      "Skip Recap",
      "Recap überspringen",
      "Salta riepilogo",
      "Passer le récap",
      "Saltar resumen",
      "Omitir resumen",
      "Pular recapitulação",
      "Saltar recapitulação",
      "Пропустить обзор",
      "Pomiń podsumowanie",
      "تخطي ملخص الحلقة السابقة",
      "रिकैप छोड़ें",
      "Lewati Rekap",
      "ข้ามความเดิมตอนที่แล้ว",
      "跳過回顧",
      "요약 건너뛰기",
    ],
    credits: [
      "Skip Credits",
      "Credits überspringen",
      "Salta titoli di coda",
      "Passer le générique",
      "Saltar créditos",
      "Pular créditos",
      "Пропустить титры",
      "Pomiń napisy końcowe",
      "تخطي قائمة المشاركين (التتر)",
      "क्रेडिट छोड़ें",
      "Lewati Kredit",
      "ข้ามเครดิต",
      "跳過片尾字幕",
      "크레딧 건너뛰기",
    ],
  };

  const EXACT_LOOKUP = new Map();
  const SUBSTRING_LOOKUP = [];
  for (const kind of Object.keys(SKIP_STRINGS)) {
    for (const txt of SKIP_STRINGS[kind]) {
      const norm = txt.toLowerCase().trim();
      EXACT_LOOKUP.set(norm, kind);
      SUBSTRING_LOOKUP.push({ needle: norm, kind });
    }
  }

  const COOLDOWN_MS = 1500;
  const state = { intro: true, credits: true, recap: true };
  const lastClick = { intro: 0, credits: 0, recap: 0 };
  let lastUrl = location.href;

  function classifyText(rawText) {
    if (!rawText) return null;
    const norm = rawText.toLowerCase().trim();
    const exact = EXACT_LOOKUP.get(norm);
    if (exact) return exact;
    for (const { needle, kind } of SUBSTRING_LOOKUP) {
      if (norm.includes(needle)) return kind;
    }
    return null;
  }

  function classifyByTestid(testid) {
    if (!testid) return null;
    const t = testid.toLowerCase();
    if (!t.includes("skip")) return null;
    if (t.includes("recap")) return "recap";
    if (t.includes("credit") || t.includes("outro") || t.includes("ending")) return "credits";
    if (t.includes("intro") || t.includes("opening")) return "intro";
    return null;
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect?.();
    const s = window.getComputedStyle?.(el);
    if (!r || !s) return false;
    if (s.visibility === "hidden" || s.display === "none" || s.opacity === "0") return false;
    return r.width > 0 && r.height > 0;
  }

  function getRoots() {
    const roots = [document];
    document.querySelectorAll("*").forEach((n) => {
      if (n.shadowRoot) roots.push(n.shadowRoot);
    });
    return roots;
  }

  function tryClickButton(btn, kindHint) {
    if (!btn || btn.tagName === "A") return false;
    if (!isVisible(btn) || btn.disabled) return false;

    const text = btn.textContent || "";
    const ariaLabel = btn.getAttribute?.("aria-label") || "";
    const testid = btn.getAttribute?.("data-testid") || "";

    let kind = kindHint
      || classifyText(text)
      || classifyText(ariaLabel)
      || classifyByTestid(testid);

    if (!kind) return false;
    if (!state[kind]) return false;

    const now = Date.now();
    if (now - lastClick[kind] < COOLDOWN_MS) return false;

    try {
      lastClick[kind] = now;
      btn.click();
      console.debug(`[Auto Skip] ${kind} clicked: "${text.trim().substring(0, 60)}"`);
      return true;
    } catch (e) {
      console.debug(`[Auto Skip] click failed:`, e);
      return false;
    }
  }

  function scan() {
    for (const root of getRoots()) {
      const els = root.querySelectorAll?.('[data-testid*="skip" i]') || [];
      for (const el of els) {
        const btn = el.closest?.("button,[role='button']") || (el.tagName === "BUTTON" ? el : null);
        if (btn) {
          const kind = classifyByTestid(el.getAttribute?.("data-testid") || "");
          if (tryClickButton(btn, kind)) return;
        }
      }
    }

    for (const root of getRoots()) {
      const buttons = root.querySelectorAll?.("button, [role='button']") || [];
      for (const btn of buttons) {
        if (tryClickButton(btn)) return;
      }
    }
  }

  const observer = new MutationObserver(() => scan());

  function startObserver() {
    if (!document.body) {
      window.addEventListener("DOMContentLoaded", startObserver, { once: true });
      return;
    }
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "data-testid", "aria-label", "aria-hidden", "style", "disabled"],
    });
    scan();
  }

  setInterval(() => {
    if (lastUrl !== location.href) {
      lastUrl = location.href;
      setTimeout(scan, 300);
    }
  }, 1000);

  setInterval(scan, 1000);

  const defaults = {};
  for (const k of Object.keys(KEYS)) defaults[KEYS[k]] = true;

  chrome.storage.sync.get(defaults, (res) => {
    for (const k of Object.keys(KEYS)) state[k] = !!res[KEYS[k]];
    startObserver();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    let touched = false;
    for (const k of Object.keys(KEYS)) {
      if (changes[KEYS[k]]) {
        state[k] = !!changes[KEYS[k]].newValue;
        touched = true;
      }
    }
    if (touched) scan();
  });
})();
