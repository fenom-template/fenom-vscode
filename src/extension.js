const vscode = require('vscode');

function activate(context) {
    console.log('Fenom extension is now active!');

    const disposable = vscode.commands.registerCommand('extension.sayHello', function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        vscode.window.showInformationMessage('Fenom Template Engine Support Loaded!');
    });

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
