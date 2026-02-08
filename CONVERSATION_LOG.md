# Adaptive Card Builder - Development Conversation Log

## Project Overview

**Project:** Adaptive Card Builder Chrome Extension
**Location:** `~/projects/adaptive-card-builder`
**Purpose:** A Chrome extension with a side panel UI for visually building Adaptive Cards compatible with Microsoft Copilot Studio and Power Platform.

---

## Phase 1: Initial Implementation

### User Request
Full implementation plan for a Chrome extension (Manifest V3) with:
- Side panel UI with drag-and-click builder
- Live preview using Microsoft's Adaptive Cards JS SDK
- JSON export/import
- 6 starter templates
- 3-tab layout: Build / Preview / JSON

### Architecture
```
adaptive-card-builder/
├── manifest.json            # MV3 manifest with sidePanel permission
├── background.js            # Service worker - opens side panel on icon click
├── sidepanel.html           # Main builder UI
├── css/
│   └── sidepanel.css        # All styles
├── js/
│   ├── app.js               # Main app controller, tab switching
│   ├── builder.js            # Card element tree management
│   ├── properties.js         # Property editor for selected elements
│   ├── preview.js            # Adaptive Card rendering via AC library
│   ├── json-editor.js        # Raw JSON editor with sync
│   └── templates.js          # Starter template definitions
├── lib/
│   └── adaptivecards.js      # Microsoft AC JS renderer v3.0.1 (bundled)
│   └── adaptivecards.css     # AC default styles
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### What Was Built
- **`manifest.json`** — MV3 manifest with `sidePanel` and `storage` permissions
- **`background.js`** — Service worker that opens side panel on extension icon click
- **Icons** — Generated programmatically via Python (blue card icon, 16/48/128px PNGs)
- **`lib/`** — Adaptive Cards v3.0.1 UMD bundle installed via npm and copied locally
- **`sidepanel.html`** — Full 3-tab layout with Build/Preview/JSON tabs
- **`css/sidepanel.css`** — Clean modern styling for side panel (~400px width)
- **`js/builder.js`** — IIFE module with:
  - Internal card JSON model following AC Schema v1.5
  - Path-based element access (`getByPath`, `setByPath`, `removeByPath`)
  - Add/remove/move/select elements
  - Default element factories for 18+ element types
  - Tree rendering with nested indentation
- **`js/properties.js`** — Dynamic property editor with type-specific forms and two-way binding
- **`js/preview.js`** — AC SDK rendering with HostConfig
- **`js/json-editor.js`** — JSON textarea with debounced sync, copy-to-clipboard, import validation
- **`js/app.js`** — Main controller with tab switching, event wiring, auto-save/restore
- **`js/templates.js`** — 6 starter templates (Hero Card, Thumbnail Card, Weather Card, Input Form, Fact Set, Copilot Response)

### Adaptive Card Schema v1.5 Support
- **Containers:** Container, ColumnSet/Column, ActionSet, ImageSet
- **Elements:** TextBlock, Image, FactSet/Fact, RichTextBlock
- **Inputs:** Input.Text, Input.Number, Input.Date, Input.Time, Input.Toggle, Input.ChoiceSet
- **Actions:** Action.OpenUrl, Action.Submit, Action.ShowCard, Action.Execute

All JS files passed `node --check` syntax validation.

---

## Phase 2: Template Expansion for Copilot Studio

### User Request
> "Please add more templates specifically for Copilot Studio and Agents that user's may find useful like a variety in response options, some that are just used as part of ask with an adaptive card and any other's that would be useful for a copilot studio agent"

### Additional Context
> "If you could refer to reference architectures for any use cases that maybe useful: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/"

### Research Performed
Fetched and analyzed several Microsoft documentation pages:
- Copilot Studio guidance overview
- Reference architectures
- CUX (Conversational UX) overview
- Send message node documentation
- Ask with Adaptive Card documentation

Found specific patterns including travel booking form examples, dynamic data binding with Power Fx, and retry/validation patterns.

### What Was Built
Expanded from **6 to 39 templates** across 4 categories. Added `category` field to all templates and updated `app.js` to render templates with `<optgroup>` sections.

#### General (5 templates)
1. Hero Card — Banner image, title, subtitle, action buttons
2. Thumbnail Card — Side-by-side image and text
3. Weather Card — Icon, temperature, forecast details
4. Input Form — Text/date/choice inputs with submit
5. Fact Set — Key-value pair list (order details style)

#### Copilot Responses (17 templates)
1. Agent Greeting
2. Copilot Info Response
3. Disambiguation
4. Confirmation Prompt
5. Knowledge Article Result
6. Multi-Result List
7. Status/Progress Card
8. Escalation/Live Agent Handoff
9. Approval Request
10. CSAT Survey
11. Error/Retry
12. FAQ Suggestion Chips
13. Product Recommendation
14. Billing Summary
15. Notification/Alert
16. FAQ/Policy Lookup Response
17. Action Completed/Success

#### Ask with Adaptive Card (10 templates)
1. Contact Information
2. IT Support Ticket
3. Appointment Booking
4. Expense Submission
5. Employee Onboarding
6. Address Collection
7. Quick Poll/Vote
8. Travel Request
9. Customer Identification
10. Product Return/Exchange

#### Agent Workflows (7 templates)
1. Multi-Step Wizard
2. Authentication/Sign-In Prompt
3. Leave Request Workflow
4. Room/Resource Booking
5. Incident Report
6. Order Lookup Result
7. Password Reset Self-Service

---

## Phase 3: UX & Experiential Features

### User Request
> "Can you implement some of the nice to have experiential qualities and features I've used in my other extensions, you can find examples in /Users/joel/Projects"

> "Things I'm thinking of are dark mode light mode, popout into separate windows, open as whole new tab, navigation tour on first opening"

### Research Performed
Explored 7 of Joel's Chrome extensions at `/Users/joel/Projects`:
- **Flow Run Buddy** — Dark/light mode, toast notifications, flash animations
- **Power Platform Environment Switcher** — Walkthrough/onboarding tour with pulse highlights
- **M365 Admin Quick Links** — Toast notifications
- **Time Tracker** — Dark mode toggle
- **LinkedIn Job Title Display** — Simple options page
- **My DevOps Timesheet** — Dark mode, keyboard shortcuts
- **Adaptive Card Builder** (a different older version)

Extracted common UX patterns: dark/light mode toggle, toast notifications, keyboard shortcuts, walkthrough/onboarding tour with pulse highlights, drag-and-drop, flash animations, shake validation, Fluent Design System colors.

### What Was Built

#### Updated `sidepanel.html`
- Header with undo/redo/shortcuts/darkmode icon buttons
- Toast notification element
- Import modal for JSON pasting
- Shortcuts modal with keyboard shortcut reference (kbd elements)
- Walkthrough container for onboarding tour

#### Rewrote `css/sidepanel.css`
- **Theming:** Dark theme (default) and light theme (`body.light`) via CSS custom properties
- **Colors:** Fluent Design System (`#0078d4` primary)
- **Animations:** `fadeIn`, `fadeInScale`, `fadeInUp`, `slideUp`, `pulse-highlight`, `flash-accent`, `flash-green`, `flash-red`, `modalIn`
- **Walkthrough styles:** Overlay, welcome modal, tooltip with arrow, step indicator, progress dots, buttons
- **Drag-and-drop states:** `.drag-over`, `.dragging`, `.tree-drag-handle`
- **Toast notifications:** Slide-up animation, auto-dismiss styling
- **Shortcuts modal:** `kbd` key cap styling
- **Icon buttons:** `.icon-btn` styles for header actions
- **Transitions:** Smooth 0.2s transitions on theme-changing elements

#### Rewrote `js/app.js`
- **Toast notification system** — `showToast(message)` with auto-dismiss (2s)
- **Tab switching** — `switchTab(target)` with keyboard shortcuts
- **Undo/Redo system** — 50-level stack, `pushUndo()`, `undo()`, `redo()`, with `skipSnapshot` flag
- **Dark/Light mode toggle** — `setTheme(isLight)` with persistence via chrome.storage.local
- **Keyboard shortcuts:**
  - `1` / `2` / `3` — Switch tabs
  - `Ctrl+Z` — Undo
  - `Ctrl+Y` — Redo
  - `Delete` — Remove selected element
  - `Escape` — Close dialogs / Deselect
  - `?` — Show shortcuts help
  - `Ctrl+C` — Copy JSON (on JSON tab)
- **Popout window** — Opens extension in a separate browser window
- **Open as Tab** — Opens extension in a full browser tab
- **8-step walkthrough tour:**
  1. Welcome modal
  2. Element palette introduction
  3. Card structure tree
  4. Property editor
  5. Preview tab
  6. JSON tab
  7. Templates
  8. Dark mode toggle
  - Progress dots, step highlighting with pulse animation
  - Remembers completion state via preferences
- **Preference persistence** — `savePref()` / `loadPrefs()` with chrome.storage.local + localStorage fallback
- **Flash feedback** — Palette items flash on click

#### Updated `js/builder.js`
- **Drag-and-drop reordering** — Full drag events (dragstart, dragend, dragover, dragleave, drop)
- **Drag handle** — `⠇` icon on each tree node
- **Visual feedback** — `.dragging` and `.drag-over` CSS classes during drag
- **Drop validation** — Only allows reorder within same parent array

---

## Technical Decisions & Problem Solving

| Challenge | Solution |
|-----------|----------|
| Icon generation without image libraries | Wrote PNG binary format directly in Python |
| Bundling Adaptive Cards SDK | Installed via npm, copied UMD build to `lib/` |
| Template organization (39 templates) | Added `category` field, used `<optgroup>` in dropdown |
| Dark/light mode persistence | `chrome.storage.local` with `localStorage` fallback |
| Undo/redo with JSON model | JSON snapshot stack (50 levels), deep clone via `JSON.parse(JSON.stringify())` |
| Walkthrough tour | Step-by-step with element highlighting, progress dots, dismiss/skip |
| Drag-and-drop in tree | HTML5 Drag API with same-parent constraint validation |

---

## Current File Structure

```
adaptive-card-builder/
├── manifest.json
├── background.js
├── sidepanel.html
├── css/
│   └── sidepanel.css
├── js/
│   ├── app.js
│   ├── builder.js
│   ├── properties.js
│   ├── preview.js
│   ├── json-editor.js
│   └── templates.js
├── lib/
│   ├── adaptivecards.js
│   └── adaptivecards.css
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── node_modules/ (npm install artifact)
```

---

## Status

All requested features have been implemented:
- Full Adaptive Card builder with visual tree editor
- 39 templates across 4 categories (General, Copilot Responses, Ask with Adaptive Card, Agent Workflows)
- Dark/light mode with persistence
- Popout window and open-as-tab functionality
- 8-step onboarding walkthrough tour
- Undo/redo (50-level stack)
- Keyboard shortcuts
- Toast notifications
- Drag-and-drop reordering
- Flash feedback animations
- All JS files pass syntax validation (`node --check`)
