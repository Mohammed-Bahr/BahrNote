import "./App.css";
import { NoteEditor } from "./Editor/NoteEditor";

function App() {
  return (
    <main className="app-shell">
      <aside className="left-sidebar">Files</aside>
      <section className="editor-pane">
        <NoteEditor />
      </section>
      <aside className="right-sidebar">Outline</aside>
    </main>
  );
}

export default App;
