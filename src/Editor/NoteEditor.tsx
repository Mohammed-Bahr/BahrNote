import { useCallback, useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { editorExtensions } from "./EditorExtensions";
import { EditorToolbar } from "./EditorToolbar";
import "katex/dist/katex.min.css";

export function NoteEditor() {
  const [isPreview, setIsPreview] = useState(false);

  const editor = useEditor({
    extensions: editorExtensions,
    content: `
      <h1>Untitled note</h1>
      <p>Welcome to BahrNote! Start writing in markdown.</p>
      <p>Try features like: <strong>bold</strong>, <em>italic</em>, <code>code</code>, or <s>strikethrough</s>.</p>
      <h2>Features</h2>
      <ul>
        <li>Tables — click ⊞ Table in the toolbar</li>
        <li>Code blocks with syntax highlighting</li>
        <li>Callouts — click 💬 Callout</li>
        <li>Math (LaTeX) — type $x^2 + y^2 = z^2$</li>
        <li>Task lists — click ☑</li>
      </ul>
      <blockquote>This is a blockquote.</blockquote>
    `,
    editable: !isPreview,
    onUpdate({ editor }) {
      const json = editor.getJSON();
      console.log(json);
    },
  });

  // Sync editable state when preview toggles
  useEffect(() => {
    if (editor) {
      editor.setEditable(!isPreview);
    }
  }, [isPreview, editor]);

  const togglePreview = useCallback(() => {
    setIsPreview((prev) => !prev);
  }, []);

  // Keyboard shortcut: Ctrl+Shift+P (or Cmd+Shift+P on Mac)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "p") {
        e.preventDefault();
        togglePreview();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [togglePreview]);

  return (
    <div className={`note-editor ${isPreview ? "preview-mode" : "edit-mode"}`}>
      {!isPreview && <EditorToolbar editor={editor} isPreview={isPreview} onTogglePreview={togglePreview} />}
      <div className="editor-content-area">
        <EditorContent editor={editor} />
      </div>
      {isPreview && (
        <div className="preview-bar">
          <button onClick={togglePreview} className="preview-exit-button" title="Exit Preview (Ctrl+Shift+P)">
            ✏️ Exit Preview
          </button>
        </div>
      )}
    </div>
  );
}
