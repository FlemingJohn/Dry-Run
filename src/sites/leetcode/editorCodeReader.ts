interface MonacoEditor {
  getValue: () => string;
}

interface MonacoEditorRegistry {
  getEditors?: () => MonacoEditor[];
}

interface MonacoLibrary {
  editor?: MonacoEditorRegistry;
}

interface MonacoWindow extends Window {
  monaco?: MonacoLibrary;
}

export function readMonacoEditorCode(): string {
  const monaco = (window as MonacoWindow).monaco;
  if (monaco === undefined || monaco.editor === undefined || monaco.editor.getEditors === undefined) {
    return "";
  }
  for (const editor of monaco.editor.getEditors()) {
    const code = editor.getValue();
    if (code.trim() !== "") {
      return code;
    }
  }
  return "";
}
