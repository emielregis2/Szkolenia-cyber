/* ============================================================
   SCORM 1.2 API wrapper (wersja rozszerzona względem wzorca)
   - wyszukuje obiekt API w drzewie okien (LMS osadza go w parent/opener)
   - zapisuje lesson_location i suspend_data (wznawianie kursu)
   - raportuje rzeczywisty czas sesji (cmi.core.session_time)
   Bez LMS (podgląd lokalny) działa w trybie podglądu: tylko konsola.
   ============================================================ */
const Scorm = (function () {
  let api = null;
  let initialized = false;
  const startedAt = Date.now();
  let finished = false;

  function findAPI(win) {
    let attempts = 0;
    while (win && !win.API && win.parent && win.parent !== win && attempts < 20) {
      attempts++;
      win = win.parent;
    }
    return (win && win.API) ? win.API : null;
  }

  function locateAPI() {
    let theAPI = findAPI(window);
    if (!theAPI && window.opener) {
      try { theAPI = findAPI(window.opener); } catch (e) { /* inna domena */ }
    }
    return theAPI;
  }

  function init() {
    api = locateAPI();
    if (!api) {
      console.warn("SCORM: API LMS nie znaleziony - tryb podglądu (bez raportowania wyników).");
      initialized = false;
      return false;
    }
    const result = api.LMSInitialize("");
    initialized = (result === "true" || result === true);
    if (!initialized) console.warn("SCORM: LMSInitialize nie powiodło się.");
    return initialized;
  }

  function setValue(key, value) {
    if (!initialized || !api) { console.log("SCORM (podgląd) setValue:", key, value); return false; }
    const res = api.LMSSetValue(key, String(value));
    return res === "true" || res === true;
  }

  function getValue(key) {
    if (!initialized || !api) return "";
    return api.LMSGetValue(key);
  }

  function commit() {
    if (!initialized || !api) return false;
    return api.LMSCommit("");
  }

  // Format SCORM 1.2: HHHH:MM:SS.SS
  function formatSessionTime(ms) {
    const total = Math.max(0, Math.round(ms / 10) / 100);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = (n, w) => String(n).padStart(w, "0");
    return pad(h, 4) + ":" + pad(m, 2) + ":" + (s < 10 ? "0" : "") + s.toFixed(2);
  }

  function reportSessionTime() {
    setValue("cmi.core.session_time", formatSessionTime(Date.now() - startedAt));
  }

  function finish() {
    if (finished) return false;
    finished = true;
    if (!initialized || !api) return false;
    reportSessionTime();
    commit();
    const res = api.LMSFinish("");
    initialized = false;
    return res === "true" || res === true;
  }

  function setLessonLocation(screenId) { setValue("cmi.core.lesson_location", screenId); }
  function getLessonLocation() { return getValue("cmi.core.lesson_location"); }
  function getEntry() { return getValue("cmi.core.entry"); }          // "ab-initio" | "resume"
  function getStatus() { return getValue("cmi.core.lesson_status"); }
  function setSuspendData(str) { setValue("cmi.suspend_data", String(str).slice(0, 4000)); }
  function getSuspendData() { return getValue("cmi.suspend_data"); }

  function setScoreAndStatus(scorePercent, passed) {
    setValue("cmi.core.score.min", "0");
    setValue("cmi.core.score.max", "100");
    setValue("cmi.core.score.raw", Math.round(scorePercent));
    setValue("cmi.core.lesson_status", passed ? "passed" : "failed");
    reportSessionTime();
    commit();
  }

  function markIncomplete() {
    const st = getStatus();
    if (st === "passed" || st === "completed") return;   // nie cofamy zaliczenia
    setValue("cmi.core.lesson_status", "incomplete");
    commit();
  }

  window.addEventListener("beforeunload", finish);
  window.addEventListener("pagehide", finish);

  return {
    init, setValue, getValue, commit, finish,
    setLessonLocation, getLessonLocation, getEntry, getStatus,
    setSuspendData, getSuspendData, setScoreAndStatus, markIncomplete,
    formatSessionTime
  };
})();
