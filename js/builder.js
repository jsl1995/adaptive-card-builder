const Builder = (() => {
  let card = createEmptyCard();
  let selectedPath = null;
  let onChangeCallback = null;

  function createEmptyCard() {
    return {
      type: "AdaptiveCard",
      $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
      version: "1.5",
      body: []
    };
  }

  function getCard() {
    return JSON.parse(JSON.stringify(card));
  }

  function setCard(newCard) {
    card = JSON.parse(JSON.stringify(newCard));
    if (!card.type) card.type = "AdaptiveCard";
    if (!card.version) card.version = "1.5";
    if (!card.$schema) card.$schema = "http://adaptivecards.io/schemas/adaptive-card.json";
    if (!card.body) card.body = [];
    selectedPath = null;
    notifyChange();
  }

  function clearCard() {
    card = createEmptyCard();
    selectedPath = null;
    notifyChange();
  }

  function onChange(cb) {
    onChangeCallback = cb;
  }

  function notifyChange() {
    if (onChangeCallback) onChangeCallback();
  }

  // Path utilities: a path is an array like ["body", 2, "items", 0]
  function getByPath(path) {
    let obj = card;
    for (const key of path) {
      if (obj == null) return undefined;
      obj = obj[key];
    }
    return obj;
  }

  function setByPath(path, value) {
    if (path.length === 0) return;
    let obj = card;
    for (let i = 0; i < path.length - 1; i++) {
      obj = obj[path[i]];
      if (obj == null) return;
    }
    obj[path[path.length - 1]] = value;
  }

  function removeByPath(path) {
    if (path.length === 0) return;
    let parent = card;
    for (let i = 0; i < path.length - 1; i++) {
      parent = parent[path[i]];
      if (parent == null) return;
    }
    const key = path[path.length - 1];
    if (Array.isArray(parent)) {
      parent.splice(key, 1);
    } else {
      delete parent[key];
    }
  }

  function getContainerArray(element) {
    // Determine which child array to add to based on element type
    const type = element ? element.type : null;
    if (!type) return "body";

    if (type === "Container") return "items";
    if (type === "Column") return "items";
    if (type === "ColumnSet") return "columns";
    if (type === "ImageSet") return "images";
    if (type === "ActionSet") return "actions";
    if (type === "Action.ShowCard") return null; // special: has a card property
    return null;
  }

  function isContainerType(type) {
    return ["Container", "Column", "ColumnSet", "ImageSet", "ActionSet", "Action.ShowCard"].includes(type);
  }

  function isActionType(type) {
    return type && type.startsWith("Action.");
  }

  function createDefaultElement(type) {
    const defaults = {
      "Container": { type: "Container", items: [] },
      "ColumnSet": { type: "ColumnSet", columns: [
        { type: "Column", width: "stretch", items: [] },
        { type: "Column", width: "stretch", items: [] }
      ]},
      "ActionSet": { type: "ActionSet", actions: [] },
      "ImageSet": { type: "ImageSet", images: [] },
      "TextBlock": { type: "TextBlock", text: "New TextBlock", wrap: true },
      "Image": { type: "Image", url: "https://adaptivecards.io/content/cats/1.png", size: "medium" },
      "FactSet": { type: "FactSet", facts: [
        { title: "Fact 1", value: "Value 1" },
        { title: "Fact 2", value: "Value 2" }
      ]},
      "RichTextBlock": { type: "RichTextBlock", inlines: [{ type: "TextRun", text: "Rich text content" }] },
      "Input.Text": { type: "Input.Text", id: "input_text_" + Date.now(), label: "Text Input", placeholder: "Enter text" },
      "Input.Number": { type: "Input.Number", id: "input_number_" + Date.now(), label: "Number Input", placeholder: "Enter number" },
      "Input.Date": { type: "Input.Date", id: "input_date_" + Date.now(), label: "Date" },
      "Input.Time": { type: "Input.Time", id: "input_time_" + Date.now(), label: "Time" },
      "Input.Toggle": { type: "Input.Toggle", id: "input_toggle_" + Date.now(), title: "Toggle option", value: "false" },
      "Input.ChoiceSet": { type: "Input.ChoiceSet", id: "input_choice_" + Date.now(), label: "Choice", style: "compact", choices: [
        { title: "Option 1", value: "1" },
        { title: "Option 2", value: "2" }
      ]},
      "Action.OpenUrl": { type: "Action.OpenUrl", title: "Open URL", url: "https://example.com" },
      "Action.Submit": { type: "Action.Submit", title: "Submit" },
      "Action.ShowCard": { type: "Action.ShowCard", title: "Show Card", card: { type: "AdaptiveCard", body: [] } },
      "Action.Execute": { type: "Action.Execute", title: "Execute", verb: "doAction" }
    };
    return JSON.parse(JSON.stringify(defaults[type] || { type }));
  }

  function addElement(type) {
    const element = createDefaultElement(type);
    const isAction = isActionType(type);

    // If something is selected and it can contain this element, add inside it
    if (selectedPath) {
      const selected = getByPath(selectedPath);
      if (selected) {
        if (isAction) {
          // Actions go into actions arrays or card-level actions
          if (selected.type === "ActionSet") {
            if (!selected.actions) selected.actions = [];
            selected.actions.push(element);
            notifyChange();
            return;
          }
        } else {
          const containerKey = getContainerArray(selected);
          if (containerKey && selected[containerKey] !== undefined) {
            // For ColumnSet, add a Column if adding non-column type
            if (selected.type === "ColumnSet" && type !== "Column") {
              // Add into first column instead
              if (selected.columns && selected.columns.length > 0) {
                if (!selected.columns[0].items) selected.columns[0].items = [];
                selected.columns[0].items.push(element);
                notifyChange();
                return;
              }
            }
            if (Array.isArray(selected[containerKey])) {
              selected[containerKey].push(element);
              notifyChange();
              return;
            }
          }
        }
      }
    }

    // Default: add to card body or card actions
    if (isAction) {
      if (!card.actions) card.actions = [];
      card.actions.push(element);
    } else {
      card.body.push(element);
    }
    notifyChange();
  }

  function removeElement(path) {
    if (!path || path.length === 0) return;
    removeByPath(path);
    if (selectedPath && pathEquals(selectedPath, path)) {
      selectedPath = null;
    }
    notifyChange();
  }

  function moveElement(path, direction) {
    if (!path || path.length === 0) return;
    const index = path[path.length - 1];
    if (typeof index !== "number") return;
    const parentPath = path.slice(0, -1);
    const parent = getByPath(parentPath);
    if (!Array.isArray(parent)) return;
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= parent.length) return;
    const temp = parent[index];
    parent[index] = parent[newIndex];
    parent[newIndex] = temp;
    selectedPath = [...parentPath, newIndex];
    notifyChange();
  }

  function selectElement(path) {
    selectedPath = path;
    notifyChange();
  }

  function getSelectedPath() {
    return selectedPath;
  }

  function getSelectedElement() {
    if (!selectedPath) return null;
    return getByPath(selectedPath);
  }

  function updateSelectedProperty(key, value) {
    if (!selectedPath) return;
    const el = getByPath(selectedPath);
    if (!el) return;
    if (value === "" || value === undefined) {
      delete el[key];
    } else {
      el[key] = value;
    }
    notifyChange();
  }

  function pathEquals(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    return a.every((v, i) => v === b[i]);
  }

  // Build tree structure for rendering
  function buildTree() {
    const nodes = [];

    function walkArray(arr, parentPath, label) {
      if (!Array.isArray(arr)) return;
      arr.forEach((item, index) => {
        const path = [...parentPath, index];
        const node = {
          type: item.type || "Unknown",
          path,
          summary: getElementSummary(item),
          depth: parentPath.length > 0 ? Math.floor(parentPath.length / 2) : 0,
          selected: pathEquals(path, selectedPath),
          isContainer: isContainerType(item.type),
          children: []
        };
        nodes.push(node);

        // Walk children
        if (item.items) walkArray(item.items, [...path, "items"], "items");
        if (item.columns) walkArray(item.columns, [...path, "columns"], "columns");
        if (item.actions) walkArray(item.actions, [...path, "actions"], "actions");
        if (item.images) walkArray(item.images, [...path, "images"], "images");
        if (item.card && item.card.body) walkArray(item.card.body, [...path, "card", "body"], "body");
      });
    }

    walkArray(card.body, ["body"], "body");
    if (card.actions) {
      walkArray(card.actions, ["actions"], "actions");
    }

    return nodes;
  }

  function getElementSummary(el) {
    if (!el) return "";
    switch (el.type) {
      case "TextBlock":
        return el.text ? (el.text.length > 25 ? el.text.slice(0, 25) + "..." : el.text) : "";
      case "Image":
        return el.altText || (el.url ? "image" : "");
      case "Input.Text":
      case "Input.Number":
      case "Input.Date":
      case "Input.Time":
      case "Input.Toggle":
      case "Input.ChoiceSet":
        return el.label || el.id || "";
      case "Action.OpenUrl":
      case "Action.Submit":
      case "Action.ShowCard":
      case "Action.Execute":
        return el.title || "";
      case "FactSet":
        return el.facts ? `${el.facts.length} facts` : "";
      case "ColumnSet":
        return el.columns ? `${el.columns.length} columns` : "";
      case "Column":
        return el.width || "";
      default:
        return "";
    }
  }

  // Tree rendering with drag-and-drop
  let dragSrcPath = null;

  function renderTree(container) {
    const nodes = buildTree();
    if (nodes.length === 0) {
      container.innerHTML = '<div class="tree-empty">Add elements to start building</div>';
      return;
    }

    container.innerHTML = "";
    nodes.forEach(node => {
      const div = document.createElement("div");
      div.className = "tree-node" + (node.selected ? " selected" : "");
      div.style.paddingLeft = (8 + node.depth * 16) + "px";
      div.draggable = true;
      div.dataset.path = JSON.stringify(node.path);

      const icon = node.isContainer ? "\u25BC" : "\u25CF";
      const summary = node.summary ? ` <span class="tree-summary">${escapeHtml(node.summary)}</span>` : "";

      div.innerHTML = `
        <span class="tree-drag-handle" title="Drag to reorder">\u2847</span>
        <span class="tree-icon">${icon}</span>
        <span class="tree-label">
          <span class="tree-type">${escapeHtml(node.type)}</span>${summary}
        </span>
        <span class="tree-node-actions">
          <button class="tree-action-btn move-up" title="Move up">\u25B2</button>
          <button class="tree-action-btn move-down" title="Move down">\u25BC</button>
          <button class="tree-action-btn delete" title="Delete">\u2715</button>
        </span>
      `;

      // Drag events
      div.addEventListener("dragstart", (e) => {
        dragSrcPath = node.path;
        div.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
      });

      div.addEventListener("dragend", () => {
        div.classList.remove("dragging");
        container.querySelectorAll(".drag-over").forEach(el => el.classList.remove("drag-over"));
        dragSrcPath = null;
      });

      div.addEventListener("dragover", (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        div.classList.add("drag-over");
      });

      div.addEventListener("dragleave", () => {
        div.classList.remove("drag-over");
      });

      div.addEventListener("drop", (e) => {
        e.preventDefault();
        div.classList.remove("drag-over");
        if (!dragSrcPath) return;
        const targetPath = node.path;
        // Only allow reorder within same parent array
        if (dragSrcPath.length === targetPath.length) {
          const srcParent = dragSrcPath.slice(0, -1);
          const tgtParent = targetPath.slice(0, -1);
          if (pathEquals(srcParent, tgtParent)) {
            const srcIdx = dragSrcPath[dragSrcPath.length - 1];
            const tgtIdx = targetPath[targetPath.length - 1];
            if (srcIdx !== tgtIdx) {
              const parent = getByPath(srcParent);
              if (Array.isArray(parent)) {
                const item = parent.splice(srcIdx, 1)[0];
                parent.splice(tgtIdx, 0, item);
                selectedPath = [...tgtParent, tgtIdx];
                notifyChange();
              }
            }
          }
        }
        dragSrcPath = null;
      });

      // Click events
      div.addEventListener("click", (e) => {
        if (e.target.closest(".tree-action-btn") || e.target.closest(".tree-drag-handle")) return;
        selectElement(node.path);
      });

      div.querySelector(".move-up").addEventListener("click", (e) => {
        e.stopPropagation();
        moveElement(node.path, -1);
      });

      div.querySelector(".move-down").addEventListener("click", (e) => {
        e.stopPropagation();
        moveElement(node.path, 1);
      });

      div.querySelector(".delete").addEventListener("click", (e) => {
        e.stopPropagation();
        removeElement(node.path);
      });

      container.appendChild(div);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  return {
    getCard,
    setCard,
    clearCard,
    addElement,
    removeElement,
    moveElement,
    selectElement,
    getSelectedPath,
    getSelectedElement,
    updateSelectedProperty,
    renderTree,
    buildTree,
    onChange,
    isActionType,
    isContainerType,
    getByPath
  };
})();
