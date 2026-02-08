const Preview = (() => {
  let container = null;

  function init(el) {
    container = el;
  }

  function render() {
    if (!container) return;
    container.innerHTML = "";

    const cardJson = Builder.getCard();

    try {
      const adaptiveCard = new AdaptiveCards.AdaptiveCard();

      // Host config for a clean look
      adaptiveCard.hostConfig = new AdaptiveCards.HostConfig({
        fontFamily: "Segoe UI, Helvetica Neue, sans-serif",
        containerStyles: {
          default: {
            backgroundColor: "#ffffff",
            foregroundColors: {
              default: { default: "#333333", subtle: "#888888" },
              accent: { default: "#2979e6", subtle: "#2979e6" },
              good: { default: "#54a254", subtle: "#DD54a254" },
              warning: { default: "#e69500", subtle: "#DDe69500" },
              attention: { default: "#d94040", subtle: "#DDd94040" }
            }
          },
          emphasis: {
            backgroundColor: "#f0f0f0",
            foregroundColors: {
              default: { default: "#333333", subtle: "#888888" }
            }
          }
        },
        actions: {
          actionAlignment: "stretch",
          actionsOrientation: "horizontal",
          buttonSpacing: 8,
          maxActions: 6,
          showCard: {
            actionMode: "inline",
            inlineTopMargin: 8
          }
        },
        adaptiveCard: {
          allowCustomStyle: true
        },
        imageSet: {
          imageSize: "medium",
          maxImageHeight: 100
        }
      });

      adaptiveCard.parse(cardJson);
      const renderedCard = adaptiveCard.render();

      if (renderedCard) {
        container.appendChild(renderedCard);
      } else {
        container.innerHTML = '<div class="preview-error">Card could not be rendered. Check your JSON structure.</div>';
      }
    } catch (e) {
      container.innerHTML = `<div class="preview-error">Render error: ${escapeHtml(e.message)}</div>`;
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  return { init, render };
})();
