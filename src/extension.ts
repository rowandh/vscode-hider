import * as vscode from 'vscode';

let statusBarItem: vscode.StatusBarItem;
let isEditorHidden = false;

export function activate(context: vscode.ExtensionContext): void {
    // Restore persisted state so the status bar reflects reality after a reload
    isEditorHidden = context.globalState.get<boolean>('isEditorHidden', false);

    // Status bar button – click to toggle
    statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100
    );
    statusBarItem.command = 'vscode-hider.toggleCodeWindow';
    updateStatusBar();
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    // Register the toggle command
    const toggleCommand = vscode.commands.registerCommand(
        'vscode-hider.toggleCodeWindow',
        () => toggleCodeWindow(context)
    );
    context.subscriptions.push(toggleCommand);
}

async function toggleCodeWindow(context: vscode.ExtensionContext): Promise<void> {
    if (!isEditorHidden) {
        // ── Hide the editor area ─────────────────────────────────────────────
        await vscode.commands.executeCommand('workbench.action.toggleEditorVisibility');

        // Ensure the primary sidebar (Explorer) is open and focused
        await vscode.commands.executeCommand('workbench.view.explorer');

        // Ensure the secondary sidebar is open (Chat, Copilot, etc.)
        await vscode.commands.executeCommand('workbench.action.focusAuxiliaryBar');

        isEditorHidden = true;
    } else {
        // ── Show the editor area ─────────────────────────────────────────────
        await vscode.commands.executeCommand('workbench.action.toggleEditorVisibility');

        isEditorHidden = false;
    }

    await context.globalState.update('isEditorHidden', isEditorHidden);
    updateStatusBar();
}

function updateStatusBar(): void {
    if (isEditorHidden) {
        statusBarItem.text = '$(eye) Show Editor';
        statusBarItem.tooltip = 'VSCode Hider: click to show the editor area';
    } else {
        statusBarItem.text = '$(eye-closed) Hide Editor';
        statusBarItem.tooltip = 'VSCode Hider: click to hide the editor area and show only sidebars';
    }
}

export function deactivate(): void {
    // Nothing to clean up beyond what VS Code handles via subscriptions
}
