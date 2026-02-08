const JsonEditor = (() => {
  let textarea = null;
  let statusEl = null;
  let syncFromBuilder = true;
  let debounceTimer = null;

  function init(textareaEl, statusElement) {
    textarea = textareaEl;
    statusEl = statusElement;

    textarea.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(parseAndSync, 600);
    });

    // Tab key inserts spaces instead of switching focus
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, start) + "  " + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }
    });
  }

  function updateFromBuilder() {
    if (!textarea) return;
    syncFromBuilder = true;
    const card = Builder.getCard();
    textarea.value = JSON.stringify(card, null, 2);
    setStatus("", "");
    syncFromBuilder = false;
  }

  function parseAndSync() {
    if (!textarea) return;
    const text = textarea.value.trim();
    if (!text) {
      setStatus("Empty JSON", "error");
      return;
    }

    try {
      const parsed = JSON.parse(text);

      // Basic validation
      if (!parsed.type || parsed.type !== "AdaptiveCard") {
        setStatus('Warning: type should be "AdaptiveCard"', "error");
      }

      syncFromBuilder = true;
      Builder.setCard(parsed);
      setStatus("JSON applied", "success");
      syncFromBuilder = false;
    } catch (e) {
      setStatus("Invalid JSON: " + e.message, "error");
    }
  }

  function copyToClipboard() {
    if (!textarea) return;
    navigator.clipboard.writeText(textarea.value).then(() => {
      setStatus("Copied to clipboard!", "success");
      setTimeout(() => setStatus("", ""), 2000);
    }).catch(() => {
      // Fallback
      textarea.select();
      document.execCommand("copy");
      setStatus("Copied to clipboard!", "success");
      setTimeout(() => setStatus("", ""), 2000);
    });
  }

  function importJson(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      if (typeof parsed !== "object" || parsed === null) {
        return { success: false, error: "JSON must be an object" };
      }
      Builder.setCard(parsed);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  function setStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = "json-status" + (type ? " " + type : "");
  }

  function isSyncFromBuilder() {
    return syncFromBuilder;
  }

  return { init, updateFromBuilder, copyToClipboard, importJson, isSyncFromBuilder };
})();
