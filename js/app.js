document.addEventListener("DOMContentLoaded", () => {
  // ── DOM refs ──
  const $toast = document.getElementById("toast");
  const $walkthroughContainer = document.getElementById("walkthrough-container");
  const tabs = document.querySelectorAll(".tab");
  const tabContents = document.querySelectorAll(".tab-content");

  // ── Toast notifications ──
  let toastTimer = null;
  function showToast(message) {
    $toast.textContent = message;
    $toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $toast.hidden = true; }, 2000);
  }

  // ── Tab switching ──
  function switchTab(target) {
    tabs.forEach(t => t.classList.remove("active"));
    tabContents.forEach(tc => tc.classList.remove("active"));
    const tab = document.querySelector(`.tab[data-tab="${target}"]`);
    if (tab) tab.classList.add("active");
    document.getElementById("tab-" + target).classList.add("active");
    if (target === "json") JsonEditor.updateFromBuilder();
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  // ── Accordion toggles ──
  document.querySelectorAll(".accordion-toggle").forEach(toggle => {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      toggle.nextElementSibling.classList.toggle("open");
    });
  });

  // ── Initialize modules ──
  Properties.init(document.getElementById("property-editor"));
  Preview.init(document.getElementById("preview-container"));
  JsonEditor.init(document.getElementById("json-editor"), document.getElementById("json-status"));

  // ── Undo / Redo ──
  const undoStack = [];
  const redoStack = [];
  let skipSnapshot = false;
  const MAX_UNDO = 50;

  function pushUndo() {
    if (skipSnapshot) return;
    undoStack.push(JSON.stringify(Builder.getCard()));
    if (undoStack.length > MAX_UNDO) undoStack.shift();
    redoStack.length = 0;
    updateUndoButtons();
  }

  function undo() {
    if (undoStack.length === 0) return;
    redoStack.push(JSON.stringify(Builder.getCard()));
    const prev = undoStack.pop();
    skipSnapshot = true;
    Builder.setCard(JSON.parse(prev));
    skipSnapshot = false;
    updateUndoButtons();
    showToast("Undo");
  }

  function redo() {
    if (redoStack.length === 0) return;
    undoStack.push(JSON.stringify(Builder.getCard()));
    const next = redoStack.pop();
    skipSnapshot = true;
    Builder.setCard(JSON.parse(next));
    skipSnapshot = false;
    updateUndoButtons();
    showToast("Redo");
  }

  function updateUndoButtons() {
    document.getElementById("btn-undo").disabled = undoStack.length === 0;
    document.getElementById("btn-redo").disabled = redoStack.length === 0;
  }

  document.getElementById("btn-undo").addEventListener("click", undo);
  document.getElementById("btn-redo").addEventListener("click", redo);

  // ── Builder change handler ──
  Builder.onChange(() => {
    pushUndo();
    Builder.renderTree(document.getElementById("card-tree"));
    Properties.render();
    Preview.render(); // Real-time preview update
    saveCard();
  });

  // ── Palette items ──
  document.querySelectorAll(".palette-item").forEach(btn => {
    btn.addEventListener("click", () => {
      Builder.addElement(btn.dataset.type);
      // Flash feedback
      btn.classList.remove("flash-added");
      void btn.offsetWidth; // reflow
      btn.classList.add("flash-added");
      showToast(`Added ${btn.dataset.type}`);
    });
  });

  // ── Templates dropdown (grouped) ──
  const templateSelect = document.getElementById("template-select");
  const categories = [];
  const categoryMap = {};
  Templates.list.forEach((tpl, i) => {
    const cat = tpl.category || "Other";
    if (!categoryMap[cat]) {
      categoryMap[cat] = [];
      categories.push(cat);
    }
    categoryMap[cat].push({ index: i, name: tpl.name });
  });
  categories.forEach(cat => {
    const group = document.createElement("optgroup");
    group.label = cat;
    categoryMap[cat].forEach(item => {
      const opt = document.createElement("option");
      opt.value = item.index;
      opt.textContent = item.name;
      group.appendChild(opt);
    });
    templateSelect.appendChild(group);
  });

  templateSelect.addEventListener("change", () => {
    const idx = templateSelect.value;
    if (idx === "") return;
    const template = Templates.list[idx];
    if (!template) return;
    if (confirm(`Load "${template.name}" template? This will replace the current card.`)) {
      Builder.setCard(template.card);
      showToast(`Loaded: ${template.name}`);
    }
    templateSelect.value = "";
  });

  // ── Clear button ──
  document.getElementById("btn-clear").addEventListener("click", () => {
    if (confirm("Clear the entire card?")) {
      Builder.clearCard();
      showToast("Card cleared");
    }
  });

  // ── Preview refresh ──
  document.getElementById("btn-refresh").addEventListener("click", () => {
    Preview.render();
    showToast("Preview refreshed");
  });

  // ── JSON copy ──
  document.getElementById("btn-copy").addEventListener("click", () => {
    JsonEditor.copyToClipboard();
    showToast("Copied to clipboard!");
  });

  // ── Import modal ──
  const importModal = document.getElementById("import-modal");
  const importTextarea = document.getElementById("import-textarea");
  const importError = document.getElementById("import-error");

  function openModal(modal) { modal.classList.remove("hidden"); }
  function closeModal(modal) { modal.classList.add("hidden"); }

  document.getElementById("btn-import").addEventListener("click", () => {
    importTextarea.value = "";
    importError.classList.add("hidden");
    openModal(importModal);
    importTextarea.focus();
  });

  document.getElementById("btn-import-cancel").addEventListener("click", () => closeModal(importModal));
  importModal.querySelector(".modal-backdrop").addEventListener("click", () => closeModal(importModal));

  document.getElementById("btn-import-confirm").addEventListener("click", () => {
    const result = JsonEditor.importJson(importTextarea.value);
    if (result.success) {
      closeModal(importModal);
      showToast("JSON imported successfully");
    } else {
      importError.textContent = "Error: " + result.error;
      importError.classList.remove("hidden");
    }
  });

  // ── Shortcuts modal ──
  const shortcutsModal = document.getElementById("shortcuts-modal");
  document.getElementById("btn-shortcuts").addEventListener("click", () => openModal(shortcutsModal));
  document.getElementById("btn-shortcuts-close").addEventListener("click", () => closeModal(shortcutsModal));
  shortcutsModal.querySelector(".modal-backdrop").addEventListener("click", () => closeModal(shortcutsModal));

  // ── Dark / Light mode ──
  const $btnDarkMode = document.getElementById("btn-darkmode");

  function setTheme(isLight) {
    if (isLight) {
      document.body.classList.add("light");
      $btnDarkMode.innerHTML = "&#x263C;"; // sun
      $btnDarkMode.title = "Switch to dark mode";
    } else {
      document.body.classList.remove("light");
      $btnDarkMode.innerHTML = "&#x263E;"; // moon
      $btnDarkMode.title = "Switch to light mode";
    }
    savePref("theme", isLight ? "light" : "dark");
  }

  $btnDarkMode.addEventListener("click", () => {
    setTheme(!document.body.classList.contains("light"));
  });

  // ── Keyboard shortcuts ──
  document.addEventListener("keydown", (e) => {
    const isInput = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);

    // Escape: close any open modal or deselect
    if (e.key === "Escape") {
      if (!shortcutsModal.classList.contains("hidden")) { closeModal(shortcutsModal); return; }
      if (!importModal.classList.contains("hidden")) { closeModal(importModal); return; }
      if ($walkthroughContainer.innerHTML) { dismissWalkthrough(); return; }
      Builder.selectElement(null);
      return;
    }

    // Ctrl+Z / Ctrl+Y: Undo/Redo
    if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) { e.preventDefault(); undo(); return; }
    if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) { e.preventDefault(); redo(); return; }

    // Don't trigger shortcuts while typing in inputs
    if (isInput) return;

    // Tab switching: 1, 2
    if (e.key === "1") { switchTab("build"); return; }
    if (e.key === "2") { switchTab("json"); return; }

    // Delete selected element
    if (e.key === "Delete" || e.key === "Backspace") {
      const path = Builder.getSelectedPath();
      if (path) { Builder.removeElement(path); showToast("Element removed"); }
      return;
    }

    // ? - show shortcuts
    if (e.key === "?" || (e.shiftKey && e.key === "/")) {
      openModal(shortcutsModal);
      return;
    }
  });

  // ── Popout / Open as tab ──
  const $btnPopout = document.getElementById("btn-popout");
  const $btnOpenTab = document.getElementById("btn-open-tab");

  $btnPopout.addEventListener("click", () => {
    const width = 500;
    const height = 750;
    const left = window.screen.width - width - 40;
    const top = 60;
    window.open(
      chrome.runtime.getURL("sidepanel.html"),
      "acb-popout",
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  });

  $btnOpenTab.addEventListener("click", () => {
    chrome.tabs.create({ url: chrome.runtime.getURL("sidepanel.html?mode=tab") });
  });

  // ── Tab mode detection & layout ──
  function detectAndApplyTabMode() {
    const isTabMode = window.location.search.includes("mode=tab") || window.innerWidth > 600;
    const isPopout = window.opener !== null;
    
    if (isTabMode && !isPopout) {
      document.body.classList.add("tab-mode");
      // Hide popout/tab buttons when already in tab mode
      $btnPopout.style.display = "none";
      $btnOpenTab.style.display = "none";
    } else if (isPopout) {
      document.body.classList.add("popout-mode");
      // Hide both buttons in popout
      $btnPopout.style.display = "none";
      $btnOpenTab.style.display = "none";
    }
  }
  
  detectAndApplyTabMode();
  window.addEventListener("resize", () => {
    // Only auto-detect in tab mode
    if (window.location.search.includes("mode=tab")) {
      detectAndApplyTabMode();
    }
  });

  // ── Resizable Panel Handle ──
  (function initResizeHandle() {
    const resizeHandle = document.getElementById("resize-handle");
    const builderPanel = document.getElementById("builder-panel");
    const tabBuild = document.getElementById("tab-build");
    
    if (!resizeHandle || !builderPanel || !tabBuild) {
      console.error("Resize elements not found");
      return;
    }
    
    let isResizing = false;
    let startX = 0;
    let startWidth = 0;

    resizeHandle.addEventListener("mousedown", function(e) {
      // Only work in tab mode
      if (!document.body.classList.contains("tab-mode")) {
        return;
      }
      
      isResizing = true;
      startX = e.pageX;
      startWidth = builderPanel.getBoundingClientRect().width;
      
      document.body.classList.add("resizing");
      resizeHandle.classList.add("dragging");
      
      e.preventDefault();
    }, true);

    window.addEventListener("mousemove", function(e) {
      if (!isResizing) return;
      
      const diff = e.pageX - startX;
      const maxWidth = tabBuild.getBoundingClientRect().width * 0.7;
      const newWidth = Math.max(280, Math.min(startWidth + diff, maxWidth));
      
      // Direct style manipulation
      builderPanel.style.flex = `0 0 ${newWidth}px`;
      builderPanel.style.width = `${newWidth}px`;
    }, true);

    window.addEventListener("mouseup", function() {
      if (!isResizing) return;
      
      isResizing = false;
      document.body.classList.remove("resizing");
      resizeHandle.classList.remove("dragging");
      
      // Save the width preference
      const currentWidth = builderPanel.getBoundingClientRect().width;
      savePref("builderWidth", currentWidth);
    }, true);

    // Restore saved width after tab mode is applied
    setTimeout(() => {
      loadPrefs(["builderWidth"], (result) => {
        if (result.builderWidth && document.body.classList.contains("tab-mode")) {
          const w = result.builderWidth;
          builderPanel.style.flex = `0 0 ${w}px`;
          builderPanel.style.width = `${w}px`;
        }
      });
    }, 100);
  })();

  // ── Walkthrough / Onboarding Tour ──
  const walkthroughSteps = [
    {
      title: "Templates",
      description: "Start quickly by loading a pre-built template. We have cards for Copilot Studio, input forms, and more.",
      selector: "#template-select"
    },
    {
      title: "Element Palette",
      description: "Click any element to add it to your card. Elements go into the body; actions go to the card's action bar.",
      selector: ".palette"
    },
    {
      title: "Card Structure",
      description: "Your card's element tree. Click to select, drag to reorder, and use the buttons to move or delete.",
      selector: ".card-tree-section"
    },
    {
      title: "Property Editor",
      description: "When you select an element, its properties appear here. Changes update the card in real-time.",
      selector: ".property-editor-section"
    },
    {
      title: "Live Preview",
      description: "See your card rendered in real-time using Microsoft's Adaptive Cards SDK. In full tab mode, the preview appears alongside the builder.",
      selector: "#preview-container"
    },
    {
      title: "JSON Export",
      description: "The JSON tab shows your card's raw JSON. Copy it, edit it, or import existing cards.",
      selector: '.tab[data-tab="json"]'
    },
    {
      title: "Undo & Redo",
      description: "Made a mistake? Use undo/redo buttons or Ctrl+Z / Ctrl+Y to go back and forth.",
      selector: "#btn-undo"
    },
    {
      title: "Dark & Light Mode",
      description: "Toggle between dark and light themes to match your preference.",
      selector: "#btn-darkmode"
    }
  ];

  let walkthroughActive = false;
  let walkthroughStep = 0;

  function showWelcomeModal() {
    walkthroughActive = true;
    $walkthroughContainer.innerHTML = `
      <div class="walkthrough-overlay"></div>
      <div class="walkthrough-welcome">
        <div class="walkthrough-welcome-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        </div>
        <h2>Welcome to Adaptive Card Builder!</h2>
        <p>Build interactive Adaptive Cards for Copilot Studio and Power Platform with a visual drag-and-click builder.</p>
        <div class="walkthrough-welcome-actions">
          <button class="walkthrough-start-btn" id="walkthrough-start">Start Tour</button>
          <button class="walkthrough-dismiss-btn" id="walkthrough-dismiss">Skip for now</button>
        </div>
      </div>
    `;
    document.getElementById("walkthrough-start").addEventListener("click", () => {
      walkthroughStep = 0;
      showWalkthroughStep();
    });
    document.getElementById("walkthrough-dismiss").addEventListener("click", dismissWalkthrough);
  }

  function showWalkthroughStep() {
    if (!walkthroughActive || walkthroughStep >= walkthroughSteps.length) {
      completeWalkthrough();
      return;
    }

    const step = walkthroughSteps[walkthroughStep];
    const targetEl = document.querySelector(step.selector);

    if (!targetEl) {
      walkthroughStep++;
      showWalkthroughStep();
      return;
    }

    // Clear previous highlights
    document.querySelectorAll(".walkthrough-highlight").forEach(el => el.classList.remove("walkthrough-highlight"));
    
    // Scroll element into view first
    targetEl.scrollIntoView({ behavior: "instant", block: "nearest" });
    
    // Small delay to let scroll complete, then position tooltip
    setTimeout(() => {
      if (!walkthroughActive) return;
      
      targetEl.classList.add("walkthrough-highlight");

      // Get element position after scroll
      const rect = targetEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const tooltipHeight = 180; // approximate height of tooltip
      
      // Decide if tooltip goes above or below
      let tooltipTop;
      let arrowPosition = "top"; // arrow points up (tooltip below element)
      
      if (rect.bottom + tooltipHeight + 20 > viewportHeight) {
        // Not enough space below, position above
        tooltipTop = Math.max(10, rect.top - tooltipHeight - 12);
        arrowPosition = "bottom"; // arrow points down (tooltip above element)
      } else {
        // Position below
        tooltipTop = rect.bottom + 12;
      }
      
      // Keep tooltip in horizontal bounds
      const arrowLeft = Math.max(20, Math.min(rect.left + rect.width / 2 - 6, window.innerWidth - 32));

      // Progress dots
      const dotsHtml = walkthroughSteps.map((_, i) => {
        let cls = "walkthrough-dot";
        if (i < walkthroughStep) cls += " completed";
        else if (i === walkthroughStep) cls += " active";
        return `<div class="${cls}"></div>`;
      }).join("");

      $walkthroughContainer.innerHTML = `
        <div class="walkthrough-overlay"></div>
        <div class="walkthrough-tooltip arrow-${arrowPosition}" style="top: ${tooltipTop}px; --arrow-left: ${arrowLeft}px;">
          <div class="walkthrough-step-indicator">
            <div class="walkthrough-step-badge">${walkthroughStep + 1}</div>
            <div class="walkthrough-step-count">of ${walkthroughSteps.length}</div>
          </div>
          <div class="walkthrough-title">${step.title}</div>
          <div class="walkthrough-description">${step.description}</div>
          <div class="walkthrough-actions">
            <button class="walkthrough-skip" id="wt-skip">Skip tour</button>
            <div class="walkthrough-dots">${dotsHtml}</div>
            <button class="walkthrough-next" id="wt-next">${walkthroughStep === walkthroughSteps.length - 1 ? "Finish" : "Next"}</button>
          </div>
        </div>
      `;

      // Re-highlight after innerHTML
      targetEl.classList.add("walkthrough-highlight");

      document.getElementById("wt-skip").addEventListener("click", dismissWalkthrough);
      document.getElementById("wt-next").addEventListener("click", () => {
        walkthroughStep++;
        showWalkthroughStep();
      });
    }, 50);
  }

  function completeWalkthrough() {
    document.querySelectorAll(".walkthrough-highlight").forEach(el => el.classList.remove("walkthrough-highlight"));
    $walkthroughContainer.innerHTML = "";
    walkthroughActive = false;
    savePref("walkthroughDone", true);
    showToast("You're all set! Happy building.");
  }

  function dismissWalkthrough() {
    document.querySelectorAll(".walkthrough-highlight").forEach(el => el.classList.remove("walkthrough-highlight"));
    $walkthroughContainer.innerHTML = "";
    walkthroughActive = false;
    savePref("walkthroughDone", true);
  }

  // ── Persistence helpers ──
  function savePref(key, value) {
    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ [key]: value });
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e) { /* ignore */ }
  }

  function loadPrefs(keys, callback) {
    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(keys, callback);
      } else {
        const result = {};
        keys.forEach(k => {
          const v = localStorage.getItem(k);
          if (v !== null) result[k] = JSON.parse(v);
        });
        callback(result);
      }
    } catch (e) { callback({}); }
  }

  function saveCard() {
    try {
      const card = Builder.getCard();
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ savedCard: card });
      } else {
        localStorage.setItem("savedCard", JSON.stringify(card));
      }
    } catch (e) { /* ignore */ }
  }

  // ── Restore state ──
  function restoreAll() {
    loadPrefs(["savedCard", "theme", "walkthroughDone"], (result) => {
      // Theme
      if (result.theme === "light") {
        setTheme(true);
      }

      // Card
      if (result.savedCard && result.savedCard.body && result.savedCard.body.length > 0) {
        skipSnapshot = true;
        Builder.setCard(result.savedCard);
        skipSnapshot = false;
      } else {
        Builder.renderTree(document.getElementById("card-tree"));
        Properties.render();
      }
      
      // Render initial preview
      Preview.render();

      // Walkthrough on first open
      if (!result.walkthroughDone) {
        setTimeout(showWelcomeModal, 400);
      }
    });
  }

  restoreAll();
});
