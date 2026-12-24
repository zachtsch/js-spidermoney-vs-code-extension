import * as assert from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
// import * as myExtension from '../../extension';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('runs a TypeScript file with Node and reuses the terminal', async function () {
		this.timeout(30000);
		const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'typescript run '));
		const filePath = path.join(directory, 'example file.ts');
		const outputPath = path.join(directory, 'output.txt');
		const previousTerminals = new Set(vscode.window.terminals);
		const previousActiveTerminal = vscode.window.activeTerminal;
		let runTerminal: vscode.Terminal | undefined;
		const commands: { terminal: vscode.Terminal; command: string }[] = [];
		const listener = vscode.window.onDidStartTerminalShellExecution(event => {
			commands.push({ terminal: event.terminal, command: event.execution.commandLine.value });
		});
		const integrations = new Map<vscode.TerminalShellIntegration, vscode.TerminalShellIntegration['executeCommand']>();
		let shellExecutions = 0;
		const readyListener = vscode.window.onDidChangeTerminalShellIntegration(event => {
			const integration = event.shellIntegration;
			if (previousTerminals.has(event.terminal) || integrations.has(integration)) {
				return;
			}
			const original = integration.executeCommand;
			integrations.set(integration, original);
			integration.executeCommand = (commandLine: string, args?: string[]): vscode.TerminalShellExecution => {
				shellExecutions++;
				return Reflect.apply(original, integration, args === undefined ? [commandLine] : [commandLine, args]);
			};
		});

		try {
			fs.writeFileSync(filePath, `const message: string = 'ran\\n';\nrequire('node:fs').appendFileSync(${JSON.stringify(outputPath)}, message);\n`);
			const document = await vscode.workspace.openTextDocument(filePath);
			await vscode.window.showTextDocument(document);
			await vscode.extensions.getExtension('EasierTeaching.javascript--spidermonkey--run-button')!.activate();

			for (let runs = 1; runs <= 2; runs++) {
				await vscode.commands.executeCommand('javascript--spidermonkey--run-button.tsx');
				const deadline = Date.now() + 12000;
				while ((!fs.existsSync(outputPath) || fs.readFileSync(outputPath, 'utf8') !== 'ran\n'.repeat(runs)) && Date.now() < deadline) {
					await new Promise(resolve => setTimeout(resolve, 100));
				}
				assert.strictEqual(fs.existsSync(outputPath) ? fs.readFileSync(outputPath, 'utf8') : '', 'ran\n'.repeat(runs));
				if (runs === 1) {
					runTerminal = vscode.window.activeTerminal;
					assert.ok(runTerminal);
					if (!previousActiveTerminal) {
						assert.ok(!previousTerminals.has(runTerminal));
					}
				} else {
					assert.strictEqual(vscode.window.activeTerminal, runTerminal);
				}
			}
			if (runTerminal?.shellIntegration) {
				assert.deepStrictEqual(
					commands.filter(event => event.terminal === runTerminal).map(event => event.command),
					[`node "${filePath}"`, `node "${filePath}"`]
				);
				if (!previousActiveTerminal) {
					assert.strictEqual(shellExecutions, 1, 'A new terminal should use shell integration once');
				}
			}
		} finally {
			listener.dispose();
			readyListener.dispose();
			for (const [integration, original] of integrations) {
				integration.executeCommand = original;
			}
			for (const terminal of vscode.window.terminals) {
				if (!previousTerminals.has(terminal)) {
					terminal.dispose();
				}
			}
			await vscode.commands.executeCommand('workbench.action.closeActiveEditor');
			if (fs.existsSync(outputPath)) {
				fs.unlinkSync(outputPath);
			}
			if (fs.existsSync(filePath)) {
				fs.unlinkSync(filePath);
			}
			fs.rmdirSync(directory);
		}
	});
});
