# vscode-hider

A VS Code extension that adds a toggle to hide the main editor (code) window, leaving only the two sidebars visible — e.g. the **Explorer** sidebar and the **Chat / Secondary** sidebar.

---

## Features

| Action | Result |
|--------|--------|
| **Hide Editor** | Hides the editor area and shows only the primary sidebar (Explorer) and the secondary sidebar (Chat / Copilot) |
| **Show Editor** | Restores the editor area to its previous state |

The current state is shown in a **status bar button** (bottom-right). Click it to toggle, or use the keyboard shortcut.

### Keyboard shortcut

| Platform | Shortcut |
|----------|----------|
| Windows / Linux | `Ctrl+Alt+H` |
| macOS | `Cmd+Alt+H` |

You can also run the command **VSCode Hider: Toggle Code Window** from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).

---

## Requirements

- Visual Studio Code **≥ 1.65** (the `toggleEditorVisibility` workbench command is required).

---

## How to Build

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer (includes `npm`)
- [TypeScript](https://www.typescriptlang.org/) — installed automatically as a dev dependency

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/rowandh/vscode-hider.git
cd vscode-hider

# 2. Install dependencies
npm install

# 3. Compile the TypeScript source
npm run compile
```

The compiled extension lands in the `out/` directory.

---

## How to Install

### Option A — Install from VSIX (recommended for end users)

1. **Package the extension** into a `.vsix` file:

   ```bash
   npm run package
   ```

   This runs `vsce package` and produces a file like `vscode-hider-0.1.0.vsix`.

2. **Install the VSIX** in VS Code:

   - Open VS Code.
   - Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).
   - Run **Extensions: Install from VSIX…**
   - Select the generated `.vsix` file.

   Or install from the terminal:

   ```bash
   code --install-extension vscode-hider-0.1.0.vsix
   ```

3. Reload VS Code when prompted.

### Option B — Run directly from source (for development / testing)

1. Open the repository folder in VS Code:

   ```bash
   code .
   ```

2. Press `F5` (or **Run → Start Debugging**).

   VS Code opens a new **Extension Development Host** window with the extension loaded.

3. In the Extension Development Host window, try the toggle:
   - Press `Ctrl+Alt+H` / `Cmd+Alt+H`, **or**
   - Open the Command Palette and run **VSCode Hider: Toggle Code Window**, **or**
   - Click the **Hide Editor** button in the status bar (bottom-right).

---

## Extension Settings

No additional settings are required. The extension automatically persists the hidden/visible state across VS Code sessions via `globalState`.

---

## Known Issues

- The **secondary sidebar** (Chat) is only visible if you have an extension installed that registers a view there (e.g. GitHub Copilot Chat). The toggle will still open the secondary sidebar pane; it will simply appear empty otherwise.
- The `workbench.action.toggleEditorVisibility` command was introduced in VS Code 1.65. Older versions are not supported.
