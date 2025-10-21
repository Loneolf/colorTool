import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

	console.log('Congratulations, your extension "loneolf-themeTool" is now active!');

	const disposable = vscode.commands.registerCommand('loneolf-themeTool.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from themeTool!');
	});

	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
