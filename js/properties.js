const Properties = (() => {
  let container = null;

  function init(el) {
    container = el;
  }

  function render() {
    if (!container) return;
    const element = Builder.getSelectedElement();
    if (!element) {
      container.innerHTML = '<div class="props-empty">Select an element to edit properties</div>';
      return;
    }
    container.innerHTML = "";
    const type = element.type;

    // Common properties
    addGroup("Common", [
      { key: "id", label: "ID", type: "text" },
      { key: "spacing", label: "Spacing", type: "select", options: ["", "none", "small", "default", "medium", "large", "extraLarge", "padding"] },
      { key: "separator", label: "Separator", type: "checkbox" },
      { key: "isVisible", label: "Visible", type: "checkbox", defaultVal: true }
    ], element);

    // Type-specific properties
    const specs = getTypeProperties(type);
    if (specs.length > 0) {
      addGroup(type, specs, element);
    }

    // Special: FactSet facts
    if (type === "FactSet") {
      addFactsEditor(element);
    }

    // Special: Input.ChoiceSet choices
    if (type === "Input.ChoiceSet") {
      addChoicesEditor(element);
    }
  }

  function getTypeProperties(type) {
    switch (type) {
      case "TextBlock":
        return [
          { key: "text", label: "Text", type: "textarea" },
          { key: "size", label: "Size", type: "select", options: ["", "small", "default", "medium", "large", "extraLarge"] },
          { key: "weight", label: "Weight", type: "select", options: ["", "lighter", "default", "bolder"] },
          { key: "color", label: "Color", type: "select", options: ["", "default", "dark", "light", "accent", "good", "warning", "attention"] },
          { key: "wrap", label: "Wrap", type: "checkbox" },
          { key: "maxLines", label: "Max Lines", type: "number" },
          { key: "horizontalAlignment", label: "H Align", type: "select", options: ["", "left", "center", "right"] },
          { key: "isSubtle", label: "Subtle", type: "checkbox" },
          { key: "fontType", label: "Font", type: "select", options: ["", "default", "monospace"] },
          { key: "style", label: "Style", type: "select", options: ["", "default", "heading"] }
        ];
      case "Image":
        return [
          { key: "url", label: "URL", type: "text" },
          { key: "altText", label: "Alt Text", type: "text" },
          { key: "size", label: "Size", type: "select", options: ["", "auto", "stretch", "small", "medium", "large"] },
          { key: "style", label: "Style", type: "select", options: ["", "default", "person"] },
          { key: "width", label: "Width", type: "text" },
          { key: "height", label: "Height", type: "text" },
          { key: "horizontalAlignment", label: "H Align", type: "select", options: ["", "left", "center", "right"] }
        ];
      case "Container":
        return [
          { key: "style", label: "Style", type: "select", options: ["", "default", "emphasis", "good", "attention", "warning", "accent"] },
          { key: "bleed", label: "Bleed", type: "checkbox" },
          { key: "minHeight", label: "Min Height", type: "text" },
          { key: "verticalContentAlignment", label: "V Align", type: "select", options: ["", "top", "center", "bottom"] }
        ];
      case "ColumnSet":
        return [
          { key: "style", label: "Style", type: "select", options: ["", "default", "emphasis", "good", "attention", "warning", "accent"] },
          { key: "bleed", label: "Bleed", type: "checkbox" },
          { key: "minHeight", label: "Min Height", type: "text" }
        ];
      case "Column":
        return [
          { key: "width", label: "Width", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "default", "emphasis", "good", "attention", "warning", "accent"] },
          { key: "verticalContentAlignment", label: "V Align", type: "select", options: ["", "top", "center", "bottom"] },
          { key: "minHeight", label: "Min Height", type: "text" }
        ];
      case "FactSet":
        return [];
      case "RichTextBlock":
        return [
          { key: "horizontalAlignment", label: "H Align", type: "select", options: ["", "left", "center", "right"] }
        ];
      case "ImageSet":
        return [
          { key: "imageSize", label: "Image Size", type: "select", options: ["", "auto", "stretch", "small", "medium", "large"] }
        ];
      case "ActionSet":
        return [];
      case "Input.Text":
        return [
          { key: "label", label: "Label", type: "text" },
          { key: "placeholder", label: "Placeholder", type: "text" },
          { key: "value", label: "Default Value", type: "text" },
          { key: "isMultiline", label: "Multiline", type: "checkbox" },
          { key: "maxLength", label: "Max Length", type: "number" },
          { key: "isRequired", label: "Required", type: "checkbox" },
          { key: "errorMessage", label: "Error Msg", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "text", "tel", "url", "email", "password"] }
        ];
      case "Input.Number":
        return [
          { key: "label", label: "Label", type: "text" },
          { key: "placeholder", label: "Placeholder", type: "text" },
          { key: "value", label: "Default Value", type: "number" },
          { key: "min", label: "Min", type: "number" },
          { key: "max", label: "Max", type: "number" },
          { key: "isRequired", label: "Required", type: "checkbox" },
          { key: "errorMessage", label: "Error Msg", type: "text" }
        ];
      case "Input.Date":
        return [
          { key: "label", label: "Label", type: "text" },
          { key: "value", label: "Default Value", type: "text" },
          { key: "min", label: "Min Date", type: "text" },
          { key: "max", label: "Max Date", type: "text" },
          { key: "isRequired", label: "Required", type: "checkbox" },
          { key: "errorMessage", label: "Error Msg", type: "text" }
        ];
      case "Input.Time":
        return [
          { key: "label", label: "Label", type: "text" },
          { key: "value", label: "Default Value", type: "text" },
          { key: "min", label: "Min Time", type: "text" },
          { key: "max", label: "Max Time", type: "text" },
          { key: "isRequired", label: "Required", type: "checkbox" },
          { key: "errorMessage", label: "Error Msg", type: "text" }
        ];
      case "Input.Toggle":
        return [
          { key: "title", label: "Title", type: "text" },
          { key: "value", label: "Default", type: "text" },
          { key: "valueOn", label: "Value On", type: "text" },
          { key: "valueOff", label: "Value Off", type: "text" },
          { key: "isRequired", label: "Required", type: "checkbox" },
          { key: "errorMessage", label: "Error Msg", type: "text" }
        ];
      case "Input.ChoiceSet":
        return [
          { key: "label", label: "Label", type: "text" },
          { key: "value", label: "Default Value", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "compact", "expanded", "filtered"] },
          { key: "isMultiSelect", label: "Multi-Select", type: "checkbox" },
          { key: "isRequired", label: "Required", type: "checkbox" },
          { key: "errorMessage", label: "Error Msg", type: "text" }
        ];
      case "Action.OpenUrl":
        return [
          { key: "title", label: "Title", type: "text" },
          { key: "url", label: "URL", type: "text" },
          { key: "iconUrl", label: "Icon URL", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "default", "positive", "destructive"] },
          { key: "tooltip", label: "Tooltip", type: "text" }
        ];
      case "Action.Submit":
        return [
          { key: "title", label: "Title", type: "text" },
          { key: "iconUrl", label: "Icon URL", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "default", "positive", "destructive"] },
          { key: "tooltip", label: "Tooltip", type: "text" }
        ];
      case "Action.ShowCard":
        return [
          { key: "title", label: "Title", type: "text" },
          { key: "iconUrl", label: "Icon URL", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "default", "positive", "destructive"] }
        ];
      case "Action.Execute":
        return [
          { key: "title", label: "Title", type: "text" },
          { key: "verb", label: "Verb", type: "text" },
          { key: "iconUrl", label: "Icon URL", type: "text" },
          { key: "style", label: "Style", type: "select", options: ["", "default", "positive", "destructive"] },
          { key: "tooltip", label: "Tooltip", type: "text" }
        ];
      default:
        return [];
    }
  }

  function addGroup(title, fields, element) {
    const group = document.createElement("div");
    group.className = "prop-group";
    group.innerHTML = `<div class="prop-group-title">${escapeHtml(title)}</div>`;

    fields.forEach(field => {
      const row = document.createElement("div");
      row.className = "prop-row";

      const label = document.createElement("div");
      label.className = "prop-label";
      label.textContent = field.label;
      label.title = field.key;

      const inputWrap = document.createElement("div");
      inputWrap.className = "prop-input";

      const currentVal = element[field.key];

      if (field.type === "text" || field.type === "number") {
        const input = document.createElement("input");
        input.type = field.type;
        input.value = currentVal != null ? currentVal : "";
        input.addEventListener("input", () => {
          let val = input.value;
          if (field.type === "number" && val !== "") val = Number(val);
          Builder.updateSelectedProperty(field.key, val);
        });
        inputWrap.appendChild(input);
      } else if (field.type === "textarea") {
        const textarea = document.createElement("textarea");
        textarea.value = currentVal != null ? currentVal : "";
        textarea.rows = 3;
        textarea.addEventListener("input", () => {
          Builder.updateSelectedProperty(field.key, textarea.value);
        });
        inputWrap.appendChild(textarea);
      } else if (field.type === "select") {
        const select = document.createElement("select");
        (field.options || []).forEach(opt => {
          const option = document.createElement("option");
          option.value = opt;
          option.textContent = opt || "(default)";
          if (opt === (currentVal || "")) option.selected = true;
          select.appendChild(option);
        });
        select.addEventListener("change", () => {
          Builder.updateSelectedProperty(field.key, select.value);
        });
        inputWrap.appendChild(select);
      } else if (field.type === "checkbox") {
        const input = document.createElement("input");
        input.type = "checkbox";
        if (field.defaultVal !== undefined) {
          input.checked = currentVal != null ? !!currentVal : field.defaultVal;
        } else {
          input.checked = !!currentVal;
        }
        input.addEventListener("change", () => {
          Builder.updateSelectedProperty(field.key, input.checked || undefined);
        });
        inputWrap.appendChild(input);
      }

      row.appendChild(label);
      row.appendChild(inputWrap);
      group.appendChild(row);
    });

    container.appendChild(group);
  }

  function addFactsEditor(element) {
    if (!element.facts) element.facts = [];
    const group = document.createElement("div");
    group.className = "prop-group";
    group.innerHTML = '<div class="prop-group-title">Facts</div>';

    const listDiv = document.createElement("div");
    listDiv.className = "prop-list-editor";

    function renderFacts() {
      listDiv.innerHTML = "";
      element.facts.forEach((fact, i) => {
        const item = document.createElement("div");
        item.className = "prop-list-item";
        item.innerHTML = `
          <input type="text" placeholder="Title" value="${escapeAttr(fact.title || "")}">
          <input type="text" placeholder="Value" value="${escapeAttr(fact.value || "")}">
          <button class="prop-list-remove">\u2715</button>
        `;
        const inputs = item.querySelectorAll("input");
        inputs[0].addEventListener("input", () => {
          element.facts[i].title = inputs[0].value;
          Builder.updateSelectedProperty("facts", element.facts);
        });
        inputs[1].addEventListener("input", () => {
          element.facts[i].value = inputs[1].value;
          Builder.updateSelectedProperty("facts", element.facts);
        });
        item.querySelector(".prop-list-remove").addEventListener("click", () => {
          element.facts.splice(i, 1);
          Builder.updateSelectedProperty("facts", element.facts);
          renderFacts();
        });
        listDiv.appendChild(item);
      });

      const addBtn = document.createElement("button");
      addBtn.className = "prop-list-add";
      addBtn.textContent = "+ Add Fact";
      addBtn.addEventListener("click", () => {
        element.facts.push({ title: "", value: "" });
        Builder.updateSelectedProperty("facts", element.facts);
        renderFacts();
      });
      listDiv.appendChild(addBtn);
    }

    renderFacts();
    group.appendChild(listDiv);
    container.appendChild(group);
  }

  function addChoicesEditor(element) {
    if (!element.choices) element.choices = [];
    const group = document.createElement("div");
    group.className = "prop-group";
    group.innerHTML = '<div class="prop-group-title">Choices</div>';

    const listDiv = document.createElement("div");
    listDiv.className = "prop-list-editor";

    function renderChoices() {
      listDiv.innerHTML = "";
      element.choices.forEach((choice, i) => {
        const item = document.createElement("div");
        item.className = "prop-list-item";
        item.innerHTML = `
          <input type="text" placeholder="Title" value="${escapeAttr(choice.title || "")}">
          <input type="text" placeholder="Value" value="${escapeAttr(choice.value || "")}">
          <button class="prop-list-remove">\u2715</button>
        `;
        const inputs = item.querySelectorAll("input");
        inputs[0].addEventListener("input", () => {
          element.choices[i].title = inputs[0].value;
          Builder.updateSelectedProperty("choices", element.choices);
        });
        inputs[1].addEventListener("input", () => {
          element.choices[i].value = inputs[1].value;
          Builder.updateSelectedProperty("choices", element.choices);
        });
        item.querySelector(".prop-list-remove").addEventListener("click", () => {
          element.choices.splice(i, 1);
          Builder.updateSelectedProperty("choices", element.choices);
          renderChoices();
        });
        listDiv.appendChild(item);
      });

      const addBtn = document.createElement("button");
      addBtn.className = "prop-list-add";
      addBtn.textContent = "+ Add Choice";
      addBtn.addEventListener("click", () => {
        element.choices.push({ title: "", value: "" });
        Builder.updateSelectedProperty("choices", element.choices);
        renderChoices();
      });
      listDiv.appendChild(addBtn);
    }

    renderChoices();
    group.appendChild(listDiv);
    container.appendChild(group);
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  return { init, render };
})();
