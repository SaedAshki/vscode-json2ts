import * as vscode from 'vscode';
import { JSONToTSConverter, ConverterOptions } from './converter';

let converter: JSONToTSConverter;

export function activate(context: vscode.ExtensionContext) {
    console.log('JSON to TypeScript extension activated');

    // Initialize converter with configuration
    const config = vscode.workspace.getConfiguration('json-to-ts');
    converter = new JSONToTSConverter({
        interfacePrefix: config.get('interfacePrefix', ''),
        interfaceSuffix: config.get('interfaceSuffix', ''),
        useTypeAlias: config.get('useTypeAlias', false),
        optionalProperties: config.get('optionalProperties', true),
        readonlyProperties: config.get('readonlyProperties', false),
        sortKeys: config.get('sortKeys', true),
        generateConstructors: config.get('generateConstructors', false),
        useNullishCoalescing: config.get('useNullishCoalescing', true),
        indentSize: config.get('indentSize', 2),
        maxDepth: config.get('maxDepth', 10),
    });

    // Register commands
    const convertCommand = vscode.commands.registerCommand('json-to-ts.convert', async () => {
        await convertSelection();
    });

    const convertClipboardCommand = vscode.commands.registerCommand('json-to-ts.convertClipboard', async () => {
        await convertFromClipboard();
    });

    const convertFileCommand = vscode.commands.registerCommand('json-to-ts.convertFile', async (uri: vscode.Uri) => {
        await convertFile(uri);
    });

    context.subscriptions.push(convertCommand, convertClipboardCommand, convertFileCommand);

    // Update converter when configuration changes
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration('json-to-ts')) {
            const newConfig = vscode.workspace.getConfiguration('json-to-ts');
            converter.updateOptions({
                interfacePrefix: newConfig.get('interfacePrefix', ''),
                interfaceSuffix: newConfig.get('interfaceSuffix', ''),
                useTypeAlias: newConfig.get('useTypeAlias', false),
                optionalProperties: newConfig.get('optionalProperties', true),
                readonlyProperties: newConfig.get('readonlyProperties', false),
                sortKeys: newConfig.get('sortKeys', true),
                generateConstructors: newConfig.get('generateConstructors', false),
                useNullishCoalescing: newConfig.get('useNullishCoalescing', true),
                indentSize: newConfig.get('indentSize', 2),
                maxDepth: newConfig.get('maxDepth', 10),
            });
        }
    }));

    // Register hover provider for JSON files to show TypeScript preview
    context.subscriptions.push(
        vscode.languages.registerHoverProvider('json', {
            provideHover(document, position) {
                const range = document.getWordRangeAtPosition(position, /\{[\s\S]*\}/);
                if (range) {
                    const text = document.getText(range);
                    try {
                        JSON.parse(text);
                        const ts = converter.convert(text, 'Preview');
                        return new vscode.Hover(new vscode.MarkdownString(`\`\`\`typescript\n${ts}\n\`\`\``));
                    } catch {
                        // Not valid JSON
                    }
                }
                return undefined;
            }
        })
    );
}

async function convertSelection() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
        vscode.window.showErrorMessage('No active editor');
        return;
    }

    const selection = editor.selection;
    let jsonText: string;

    if (selection.isEmpty) {
        // No selection - try to find JSON object at cursor
        const document = editor.document;
        const position = selection.active;
        const range = document.getWordRangeAtPosition(position, /\{[\s\S]*\}/);

        if (range) {
            jsonText = document.getText(range);
        } else {
            // Use entire document
            jsonText = document.getText();
        }
    } else {
        jsonText = editor.document.getText(selection);
    }

    await convertAndShow(jsonText, editor);
}

async function convertFromClipboard() {
    const jsonText = await vscode.env.clipboard.readText();
    if (!jsonText.trim()) {
        vscode.window.showErrorMessage('Clipboard is empty');
        return;
    }

    await convertAndShow(jsonText);
}

async function convertFile(uri: vscode.Uri) {
    try {
        const document = await vscode.workspace.openTextDocument(uri);
        const jsonText = document.getText();
        await convertAndShow(jsonText);
    } catch (error) {
        vscode.window.showErrorMessage(`Failed to read file: ${error}`);
    }
}

async function convertAndShow(jsonText: string, editor?: vscode.TextEditor) {
    try {
        // Validate JSON
        const parsed = JSON.parse(jsonText);

        // Generate interface name from file name or use default
        let interfaceName = 'Root';
        if (editor) {
            const fileName = editor.document.fileName.split('/').pop()?.replace('.json', '');
            if (fileName) {
                interfaceName = toPascalCase(fileName);
            }
        }

        // Convert
        const typescript = converter.convert(jsonText, interfaceName);

        // Show in new document
        const doc = await vscode.workspace.openTextDocument({
            content: typescript,
            language: 'typescript',
        });

        await vscode.window.showTextDocument(doc, { preview: false });

        vscode.window.showInformationMessage('JSON converted to TypeScript!');
    } catch (error) {
        if (error instanceof SyntaxError) {
            vscode.window.showErrorMessage(`Invalid JSON: ${error.message}`);
        } else {
            vscode.window.showErrorMessage(`Conversion failed: ${error}`);
        }
    }
}

function toPascalCase(str: string): string {
    return str
        .replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '')
        .replace(/^(.)/, (_, c) => c.toUpperCase());
}

export function deactivate() {
    console.log('JSON to TypeScript extension deactivated');
}