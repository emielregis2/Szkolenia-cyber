/* ============================================================
   Silnik kursu (wersja NIS2/KSC) - renderowanie ekranów treści,
   nawigacja po częściach, test końcowy, SCORM 1.2, wznawianie.
   Silnik jest wspólny dla modułów A, B1 i B2; treść: content.js.
   ============================================================ */
(function () {
  "use strict";

  const screens = Content.screens;
  const test = Content.test;
  const N_Q = test.questions.length;

  let idx = 0;
  const visited = new Set([0]);
  const testState = { currentQ: 0, answers: new Array(N_Q).fill(null), submitted: false, correct: 0, score: 0, passed: false };

  const el = (sel) => document.querySelector(sel);
  const content = () => el("#content");

  // ---------- Bezpieczne formatowanie tekstu ----------
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(wlamy|rodo)@action\.pl/g, '<span class="mail">$1@action.pl</span>').replace(/\n/g, "<br>");
  const letterFor = (i) => ["A", "B", "C", "D", "E"][i] || String(i + 1);

  // ---------- Grupy (stepper po częściach) ----------
  const groups = [];
  screens.forEach((s, i) => {
    let g = groups.find(x => x.key === s.group);
    if (!g) { g = { key: s.group, first: i }; groups.push(g); }
  });
  function groupLabel(key) {
    if (key === "0") return "•";
    if (key === "S") return "✓";
    if (key === "T") return "T";
    if (key === "R") return "★";
    return key;
  }

  function updateChrome() {
    const pct = Math.round((visited.size / screens.length) * 100);
    el("#progressFill").style.width = pct + "%";
    el("#progressText").textContent = `Ekran ${idx + 1} z ${screens.length}`;
    const stepperEl = el("#stepper");
    stepperEl.innerHTML = "";
    const curGroup = screens[idx].group;
    groups.forEach(g => {
      const seen = screens.some((s, i) => s.group === g.key && visited.has(i));
      const dot = document.createElement("div");
      dot.className = "step-dot" + (seen ? " visited clickable" : "") + (g.key === curGroup ? " current" : "");
      dot.textContent = groupLabel(g.key);
      const title = (Content.groupTitles || {})[g.key];
      if (title) dot.title = title;
      if (seen) dot.addEventListener("click", () => goTo(g.first));
      stepperEl.appendChild(dot);
    });
  }

  // ---------- Nawigacja ----------
  function goTo(i) {
    idx = i;
    visited.add(i);
    render();
    Scorm.setLessonLocation(screens[idx].id);
    saveState();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
  const next = () => { if (idx < screens.length - 1) goTo(idx + 1); };
  const prev = () => { if (idx > 0) goTo(idx - 1); };

  function updateBottomNav() {
    const s = screens[idx];
    const nav = el("#bottomNav");
    if (s.kind === "test" || s.kind === "result") { nav.style.display = "none"; return; }
    nav.style.display = "flex";
    el("#prevBtn").style.visibility = idx === 0 ? "hidden" : "visible";
    const nextBtn = el("#nextBtn");
    nextBtn.disabled = false;
    let label = "Dalej";
    if (s.kind === "cover") label = "Rozpocznij szkolenie";
    if (screens[idx + 1] && screens[idx + 1].kind === "test") label = "Przejdź do testu";
    nextBtn.textContent = label;
  }

  // ---------- Stan / wznawianie (suspend_data) ----------
  function saveState() {
    const v = screens.map((_, i) => visited.has(i) ? "1" : "0").join("");
    const a = testState.answers.map(x => x === null ? "-" : String(x)).join("");
    Scorm.setSuspendData(`v=${v};a=${a};q=${testState.currentQ}`);
  }
  function restoreState() {
    if (Scorm.getEntry() !== "resume") return false;
    const raw = Scorm.getSuspendData();
    if (!raw) return false;
    try {
      const m = {};
      raw.split(";").forEach(p => { const k = p.indexOf("="); if (k > 0) m[p.slice(0, k)] = p.slice(k + 1); });
      if (m.v && m.v.length === screens.length) {
        for (let i = 0; i < m.v.length; i++) if (m.v[i] === "1") visited.add(i);
      }
      if (m.a && m.a.length === N_Q) {
        for (let i = 0; i < N_Q; i++) testState.answers[i] = m.a[i] === "-" ? null : parseInt(m.a[i], 10);
      }
      if (m.q) testState.currentQ = Math.min(N_Q - 1, Math.max(0, parseInt(m.q, 10) || 0));
      const loc = Scorm.getLessonLocation();
      const li = screens.findIndex(s => s.id === loc);
      if (li >= 0 && screens[li].kind !== "result") { idx = li; visited.add(li); }
      return true;
    } catch (e) { return false; }
  }

  // ---------- Renderowanie ----------
  function render() {
    const s = screens[idx];
    let html = "";
    if (s.kind === "cover") html = renderCover(s);
    else if (s.kind === "start") html = renderStart(s);
    else if (s.kind === "section") html = renderSection(s);
    else if (s.kind === "summary") html = renderSummary(s);
    else if (s.kind === "test") html = renderTest();
    else if (s.kind === "result") html = renderResult();
    else html = renderContent(s);
    content().innerHTML = `<div class="card">${html}</div>`;
    wireEvents(s);
    updateChrome();
    updateBottomNav();
  }

  function iconHtml(name) { return name && Icons[name] ? `<div class="screen-icon">${Icons[name]}</div>` : ""; }

  // Ekran 0 - strona tytułowa kursu (logo, tytuł, podtytuł, wersja)
  function renderCover(s) {
    const c = Content.course;
    return `
      <div class="cover-screen">
        <div class="start-logo"><img src="${Icons.actionLogo}" alt="${esc(c.org)}"></div>
        <h1 class="screen-title">${esc(c.title)}</h1>
        <p class="lead centered">${fmt(c.subtitle)}</p>
        <div class="cover-meta">
          <p class="version-line">${esc(c.versionLine || "")}</p>
          ${c.authorLine ? `<p class="version-line cover-author">${esc(c.authorLine)}</p>` : ""}
        </div>
      </div>
    `;
  }

  // Ekran 1 - informacje o szkoleniu (cel, czas, próg zaliczenia, dane uczestników)
  function renderStart(s) {
    return `
      ${iconHtml(s.icon || "start")}
      <h1 class="screen-title">${esc(s.title || "O szkoleniu")}</h1>
      ${(s.intro || []).map(p => `<p class="body-text">${fmt(p)}</p>`).join("")}
      <div class="start-meta">${(s.meta || []).map(m => `<div><span>${esc(m[0])}</span>${esc(m[1])}</div>`).join("")}</div>
      ${s.dataInfo ? `<div class="box info-box"><span class="box-label">${esc(s.dataInfo.label)}</span><div class="box-text">${fmt(s.dataInfo.text)}</div></div>` : ""}
    `;
  }

  function renderSection(s) {
    return `
      <div class="section-screen">
        <div class="section-num">${esc(s.number)}</div>
        <h1 class="screen-title">${esc(s.title)}</h1>
        <p class="lead centered">${fmt(s.lead)}</p>
        ${s.notes ? `<div class="box notes-box"><div class="box-text">${fmt(s.notes)}</div></div>` : ""}
      </div>`;
  }

  function renderContent(s) {
    const head = `
      <div class="module-head">
        ${iconHtml(s.icon)}
        <div class="titles">
          ${s.eyebrow ? `<div class="module-num">${esc(s.eyebrow)}</div>` : ""}
          <h2 class="module-title">${esc(s.title)}</h2>
        </div>
      </div>`;
    const lead = s.lead ? `<p class="body-text">${fmt(s.lead)}</p>` : "";
    const blocks = (s.blocks || []).map(renderBlock).join("");
    const notes = s.notes ? `<div class="box notes-box"><span class="box-label">Omówienie</span><div class="box-text">${fmt(s.notes)}</div></div>` : "";
    const basis = s.basis ? `<div class="basis">${esc(s.basis)}</div>` : "";
    return head + lead + blocks + notes + basis;
  }

  function renderBlock(b) {
    switch (b.t) {
      case "cards":
        return `<div class="cards cols-${b.cols || 1}">${b.items.map(it => `
          <div class="info-card"><div class="info-card-h">${esc(it.h)}</div><div class="info-card-t">${fmt(it.t)}</div></div>`).join("")}</div>`;
      case "stats":
        return `<div class="stats">${b.items.map(it => `
          <div class="stat"><div class="stat-big">${esc(it.big)}</div><div class="stat-body"><div class="stat-h">${esc(it.h)}</div><div class="stat-t">${fmt(it.t)}</div></div></div>`).join("")}</div>`;
      case "steps":
        return `<ol class="steps">${b.items.map((it, i) => `
          <li><span class="step-num">${b.start ? b.start + i : i + 1}</span><div><div class="step-h">${fmt(it.h)}</div>${it.t ? `<div class="step-t">${fmt(it.t)}</div>` : ""}</div></li>`).join("")}</ol>`;
      case "table":
        return `<div class="table-wrap"><table class="data-table"><thead><tr>${b.head.map((h, i) => `<th${b.hl === i ? ' class="hl"' : ""}>${fmt(h)}</th>`).join("")}</tr></thead><tbody>${
          b.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="rowh"' : (b.hl === i ? ' class="hl"' : "")}>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "callout":
        return `<div class="box ${b.kind === "must" ? "warn-box must-box" : b.kind === "warn" ? "warn-box" : b.kind === "info" ? "info-box" : "take-box"}"><span class="box-label">${esc(b.label)}</span><div class="box-text">${fmt(b.text)}</div></div>`;
      case "contact":
        return `<div class="contact-box"><div class="contact-label">${esc(b.label)}</div><div class="contact-addr">${esc(b.addr)}</div>${b.text ? `<div class="contact-text">${fmt(b.text)}</div>` : ""}</div>`;
      case "contacts":
        return `<div class="contacts">${b.items.map(it => `<div class="contact-box"><div class="contact-label">${esc(it.label)}</div><div class="contact-addr">${esc(it.addr)}</div>${it.text ? `<div class="contact-text">${fmt(it.text)}</div>` : ""}</div>`).join("")}</div>`;
      case "list":
        return `<div class="list-items">${b.items.map(it => `<div class="list-item"><span class="list-mark ${b.mark === "cross" ? "cross" : "dot"}">${b.mark === "cross" ? "✗" : "●"}</span><span>${fmt(it)}</span></div>`).join("")}</div>`;
      case "timeline": {
        const today = new Date();
        return `<div class="timeline">${b.items.map(it => {
          const done = it.date && new Date(it.date + "T23:59:59") < today;
          return `<div class="tl-item ${done ? "done" : ""}"><div class="tl-dot">${done ? "✓" : ""}</div><div class="tl-body"><div class="tl-date">${esc(it.label)}${done ? ' <span class="tl-tag">termin minął</span>' : ""}</div><div class="tl-h">${fmt(it.h)}</div>${it.t ? `<div class="tl-t">${fmt(it.t)}</div>` : ""}</div></div>`;
        }).join("")}</div>`;
      }
      case "img":
        return `<figure class="shot"><img src="${esc(b.src)}" alt="${esc(b.alt || "")}"><figcaption class="shot-cap">${esc(b.cap || "")}</figcaption></figure>`;
      case "case":
        return `
          <div class="supplement-tag">${esc(Content.supplementLabel || "Materiał uzupełniający")}</div>
          <div class="box case-box"><span class="box-label">${esc(b.label || "Przypadek z życia")} — ${esc(b.title)}</span>
            ${b.text.map(p => `<div class="box-text para">${fmt(p)}</div>`).join("")}
          </div>
          ${b.lessons && b.lessons.length ? `<div class="box take-box"><span class="box-label">${esc(b.lessonsLabel || "Wnioski dla zarządu")}</span><ul class="lessons">${b.lessons.map(l => `<li>${fmt(l)}</li>`).join("")}</ul></div>` : ""}
          ${b.reflect ? `<div class="box reflect-box"><span class="box-label">${esc(b.reflectLabel || "Pytanie do dyskusji na posiedzeniu zarządu")}</span><div class="box-text">${fmt(b.reflect)}</div></div>` : ""}
          ${b.sources && b.sources.length ? `<div class="sources"><b>Źródła:</b> ${b.sources.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>`).join(" · ")}</div>` : ""}`;
      default:
        return "";
    }
  }

  function renderSummary(s) {
    return `
      <div class="screen-icon">${Icons.summary}</div>
      <h1 class="screen-title">${esc(s.title)}</h1>
      ${s.lead ? `<p class="lead centered">${fmt(s.lead)}</p>` : ""}
      <div class="list-items summary-list">${s.items.map(it => `<div class="list-item"><span class="list-mark dot">●</span><span>${fmt(it)}</span></div>`).join("")}</div>
      ${s.notes ? `<div class="box notes-box" style="margin-top:22px"><div class="box-text">${fmt(s.notes)}</div></div>` : ""}`;
  }

  // ---------- Test ----------
  function renderTest() {
    if (testState.submitted) return `<p class="lead centered">Test zakończony. Przechodzę do wyniku…</p>`;
    const qi = testState.currentQ;
    const q = test.questions[qi];
    const selected = testState.answers[qi];
    return `
      <div class="screen-icon">${Icons.test}</div>
      <h1 class="screen-title">${esc(test.title)}</h1>
      <p class="lead centered" style="margin-bottom:6px">${esc(test.intro)}</p>
      <div class="test-progress">Pytanie ${qi + 1} z ${N_Q}</div>
      <div class="practice-q" style="font-size:17px; margin-bottom:18px;">${fmt(q.q)}</div>
      <div class="options">${q.options.map((opt, i) => `
        <button class="option-btn test-opt${selected === i ? " test-selected" : ""}" data-index="${i}">
          <span class="option-letter">${letterFor(i)}</span>${fmt(opt)}
        </button>`).join("")}</div>
      <div class="start-cta">
        <button class="btn btn-secondary" id="testPrev" ${qi === 0 ? "disabled style='visibility:hidden'" : ""}>Wstecz</button>
        <button class="btn btn-primary" id="testNext" ${selected === null ? "disabled" : ""}>${qi === N_Q - 1 ? "Zakończ test" : "Następne pytanie"}</button>
      </div>`;
  }

  function renderResult() {
    const passed = testState.passed;
    return `
      <div class="score-circle${passed ? "" : " fail"}">
        <div class="score-num">${testState.score}%</div>
        <div class="score-label">${testState.correct} z ${N_Q} poprawnych</div>
      </div>
      <div class="result-status ${passed ? "pass" : "fail"}">${passed ? "Test zaliczony" : "Test niezaliczony"}</div>
      <p class="lead centered">${passed ? fmt(Content.result.passText) : fmt(Content.result.failText)}</p>
      <div class="review-list">
        ${test.questions.map((q, i) => {
          const ok = testState.answers[i] === q.correct;
          return `<div class="review-item">
            <div class="review-q">${i + 1}. ${fmt(q.q)}</div>
            ${ok
              ? `<div class="review-correct">✓ Twoja odpowiedź (poprawna): ${fmt(q.options[q.correct])}</div>`
              : `<div class="review-wrong">✗ Twoja odpowiedź: ${testState.answers[i] === null ? "brak odpowiedzi" : fmt(q.options[testState.answers[i]])}</div>
                 <div class="review-correct">✓ Poprawna odpowiedź: ${fmt(q.options[q.correct])}</div>`}
            ${q.basis ? `<div class="review-basis">Podstawa: ${esc(q.basis)}</div>` : ""}
          </div>`;
        }).join("")}
      </div>
      ${!passed ? `<div class="start-cta"><button class="btn btn-primary" id="retakeBtn">Podejdź do testu ponownie</button></div>` : ""}`;
  }

  // ---------- Zdarzenia ----------
  function wireEvents(s) {
    if (s.kind === "test") {
      content().querySelectorAll(".test-opt").forEach(btn => btn.addEventListener("click", () => {
        testState.answers[testState.currentQ] = parseInt(btn.dataset.index, 10);
        saveState();
        render();
      }));
      const p = el("#testPrev");
      if (p) p.addEventListener("click", () => { if (testState.currentQ > 0) { testState.currentQ--; saveState(); render(); } });
      const n = el("#testNext");
      if (n) n.addEventListener("click", () => {
        if (testState.currentQ < N_Q - 1) { testState.currentQ++; saveState(); render(); } else finishTest();
      });
    }
    if (s.kind === "result") {
      const r = el("#retakeBtn");
      if (r) r.addEventListener("click", () => {
        testState.currentQ = 0;
        testState.answers = new Array(N_Q).fill(null);
        testState.submitted = false;
        goTo(screens.findIndex(sc => sc.kind === "test"));
      });
    }
  }

  function finishTest() {
    let correct = 0;
    test.questions.forEach((q, i) => { if (testState.answers[i] === q.correct) correct++; });
    testState.correct = correct;
    testState.score = Math.round((correct / N_Q) * 100);
    testState.passed = correct >= test.minCorrect;      // próg z pakietu dokumentacyjnego
    testState.submitted = true;
    Scorm.setScoreAndStatus(testState.score, testState.passed);
    goTo(screens.findIndex(sc => sc.kind === "result"));
  }

  // ---------- Inicjalizacja ----------
  function init() {
    Scorm.init();
    const resumed = restoreState();
    Scorm.markIncomplete();
    el("#prevBtn").addEventListener("click", prev);
    el("#nextBtn").addEventListener("click", next);
    render();
    if (resumed) Scorm.setLessonLocation(screens[idx].id);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
