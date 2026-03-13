import { exec } from 'child_process';
import * as path from 'path';
import * as vscode from 'vscode';

const SOUNDS: Record<string, string> = {
	error: 'error.mp3',
	warning: 'warning.mp3',
	success: 'success.mp3',
};

const CONFIG_SECTION = 'kattakada-evide-ullath';

let extensionPath: string;
let previousEditorState = 'success';
let debounce: NodeJS.Timeout | undefined;

function getConfig() {
	return vscode.workspace.getConfiguration(CONFIG_SECTION);
}

function play(file: string) {
	const soundPath = path.join(extensionPath, 'sounds', file);
	const cmd =
		process.platform === 'darwin'
			? `afplay "${soundPath}"`
			: process.platform === 'win32'
				? `powershell -c "Add-Type -AssemblyName presentationCore; $p = New-Object System.Windows.Media.MediaPlayer; $p.Open([Uri]'${soundPath}'); $p.Play(); Start-Sleep -Seconds 2"`
				: `mpg123 -q "${soundPath}" 2>/dev/null || ffplay -nodisp -autoexit "${soundPath}" 2>/dev/null`;
	exec(cmd, (err) => err && console.error('[kattakada-evide-ullath]', err.message));
}

function getEditorState(): string {
	let hasError = false;
	let hasWarning = false;
	for (const [, list] of vscode.languages.getDiagnostics()) {
		for (const d of list) {
			if (d.severity === vscode.DiagnosticSeverity.Error) hasError = true;
			else if (d.severity === vscode.DiagnosticSeverity.Warning) hasWarning = true;
		}
	}
	return hasError ? 'error' : hasWarning ? 'warning' : 'success';
}

/** Map terminal exit code to state: 0 = success, 1 = warning, 2+ = error */
function exitCodeToState(code: number): string {
	if (code === 0) return 'success';
	if (code === 1) return 'warning';
	return 'error';
}

export function activate(context: vscode.ExtensionContext) {
	extensionPath = context.extensionPath;

	// Editor (diagnostics) sounds
	context.subscriptions.push(
		vscode.languages.onDidChangeDiagnostics(() => {
			if (!getConfig().get<boolean>('editorSounds', true)) return;
			if (debounce) clearTimeout(debounce);
			debounce = setTimeout(() => {
				const state = getEditorState();
				if (state !== previousEditorState) {
					play(SOUNDS[state]);
					previousEditorState = state;
				}
			}, 500);
		})
	);

	// Terminal sounds: per-command (when shell integration reports exit) or when terminal closes
	if (typeof vscode.window.onDidEndTerminalShellExecution === 'function') {
		context.subscriptions.push(
			vscode.window.onDidEndTerminalShellExecution((e) => {
				if (!getConfig().get<boolean>('terminalSounds', true)) return;
				if (e.exitCode === undefined) return;
				play(SOUNDS[exitCodeToState(e.exitCode)]);
			})
		);
	}
	context.subscriptions.push(
		vscode.window.onDidCloseTerminal((terminal) => {
			if (!getConfig().get<boolean>('terminalSounds', true)) return;
			const code = terminal.exitStatus?.code;
			if (code === undefined) return;
			play(SOUNDS[exitCodeToState(code)]);
		})
	);
}

export function deactivate() {
	if (debounce) clearTimeout(debounce);
}
