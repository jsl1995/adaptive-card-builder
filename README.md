# Adaptive Card Builder

A Chrome extension for visually building [Adaptive Cards](https://adaptivecards.io/) for Microsoft Copilot Studio, Power Platform, and Teams.

![Adaptive Card Builder Screenshot](docs/screenshot.png)

## Features

- **Visual Builder** - Drag-and-drop interface to build cards without writing JSON
- **Real-time Preview** - See your card rendered live as you build
- **Side-by-Side Layout** - Builder and preview panels with resizable divider (in full tab mode)
- **JSON Editor** - Direct JSON editing with syntax validation
- **Templates** - Pre-built templates for common card patterns
- **Undo/Redo** - Full history support with Ctrl+Z / Ctrl+Y
- **Import/Export** - Copy JSON to clipboard or import existing cards
- **Dark/Light Mode** - Match your preferred theme
- **Persistent State** - Your work is automatically saved

## Installation

### From Source

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/adaptive-card-builder.git
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" in the top right

4. Click "Load unpacked" and select the cloned folder

5. The extension icon will appear in your toolbar

## Usage

### Side Panel Mode
Click the extension icon to open the builder in Chrome's side panel. Great for building cards while viewing reference content.

### Full Tab Mode
Click the "Open in new tab" button (↗) for a full-screen experience with:
- Builder panel on the left
- Live preview on the right
- Resizable divider between panels

### Building Cards

1. **Add Elements** - Click items in the palette to add them to your card
2. **Select & Edit** - Click elements in the card tree to edit their properties
3. **Reorder** - Drag elements in the tree to reorder them
4. **Preview** - See changes instantly in the preview panel
5. **Export** - Switch to JSON tab and copy the output

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `1` | Switch to Build tab |
| `2` | Switch to JSON tab |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Delete` | Remove selected element |
| `Escape` | Deselect / Close dialogs |
| `?` | Show keyboard shortcuts |

## Supported Elements

### Containers
- Container
- ColumnSet
- ActionSet
- ImageSet

### Elements
- TextBlock
- Image
- FactSet
- RichTextBlock

### Inputs
- Input.Text
- Input.Number
- Input.Date
- Input.Time
- Input.Toggle
- Input.ChoiceSet

### Actions
- Action.OpenUrl
- Action.Submit
- Action.ShowCard
- Action.Execute

## Templates

Built-in templates include:
- Welcome Card
- Contact Form
- Survey/Feedback
- Product Card
- Status Update
- Copilot Studio patterns

## Development

The extension is built with vanilla JavaScript, HTML, and CSS. No build step required.

### Project Structure

```
adaptive-card-builder/
├── manifest.json       # Chrome extension manifest
├── background.js       # Service worker for side panel
├── sidepanel.html      # Main UI
├── css/
│   └── sidepanel.css   # Styles
├── js/
│   ├── app.js          # Main application logic
│   ├── builder.js      # Card building logic
│   ├── properties.js   # Property editor
│   ├── preview.js      # Card preview rendering
│   ├── json-editor.js  # JSON editor
│   └── templates.js    # Card templates
├── lib/
│   ├── adaptivecards.js   # Microsoft Adaptive Cards SDK
│   └── adaptivecards.css  # SDK styles
└── icons/              # Extension icons
```

### Local Development

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Reload the side panel or tab

## Compatibility

- Chrome 114+ (requires Side Panel API)
- Edge 114+ (Chromium-based)

## Credits

- [Microsoft Adaptive Cards SDK](https://adaptivecards.io/)
- Icons from the project's custom design

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
