---
created: 2026-05-15 09:01
modified: 2026-05-15 09:01
tags:
  - Devops
source:
---
First the frame works i going to use is :
1. **Frontend** : React.js
2. **Bachend** : Rust .
	
i Am planing for doing an assume obsidian open source alternative with this main features :
3. 100% support for md format features.
4. build in colors for text like notion or somthing like this plugin on obsidian (https://github.com/Superschnizel/obsidian-fast-text-color.git)
5. built in highlighter somthing also like this plugin (https://github.com/chetachiezikeuzor/Highlightr-Plugin)

 Now what about **theme** i need it to work as the user choices not any preloaded themes   :
 6. the back ground i want it to be fully customize-able like zen browser when comes to colors .
 7. i need ui that makes user to be able to change every thing in ui colors such like headers or virtical columns tabs colors and so on 

- also i want global search for words and global search for files i need also user to be able to add images as cover in the top of not like notion or add icons .

- also to add to the right panel by default the outlines of the curront file like obsidian .
	
Thats it look my main goal is to be able to create somthing that take the advantages of notion and obsidian in one app , to make user costumize it as they want not to test and try different themes from another creatores who did it for themselves 
	
i Am planing for doing an assume obsidian open source alternative with this main features :
3. 100% support for md format features.
4. build in colors for text like notion or somthing like this plugin on obsidian (https://github.com/Superschnizel/obsidian-fast-text-color.git)
5. built in highlighter somthing also like this plugin (https://github.com/chetachiezikeuzor/Highlightr-Plugin)

 Now what about **theme** i need it to work as the user choices not any preloaded themes   :
 6. the back ground i want it to be fully customize-able like zen browser when comes to colors .
 7. i need ui that makes user to be able to change every thing in ui colors such like headers or virtical columns tabs colors and so on 

- also i want global search for words and global search for files i need also user to be able to add images as cover in the top of not like notion or add icons .

- also to add to the right panel by default the outlines of the curront file like obsidian .
	
Thats it look my main goal is to be able to create somthing that take the advantages of notion and obsidian in one app , to make user costumize it as they want not to test and try different themes from another creatores who did it for themselves 


---

# Project Details :

Your idea is ambitious—in a good way. You’re basically trying to build:

- the Markdown power of Obsidian
    
- the beautiful editing UX of [Notion](https://www.notion.so?utm_source=chatgpt.com)
    
- the deep customization of [Zen Browser](https://zen-browser.app?utm_source=chatgpt.com)
    
- all inside one cross-platform desktop app written in Rust.
    

That’s a serious project, but absolutely possible.

Since you **already learned Rust**, here’s what I’d recommend for your tech stack.

---

# 1) Desktop Framework → Use Tauri (Best choice)

- [x]  Use [Tauri](https://tauri.app?utm_source=chatgpt.com).

Why Tauri?

✅ Backend in Rust  
✅ Runs on Linux / macOS / Windows  
✅ Small binary size  
✅ Better memory usage than [Electron](https://www.electronjs.org?utm_source=chatgpt.com)  
✅ Frontend can be React

Your architecture:

```text
Frontend (React + TypeScript)
        ↓
Tauri Bridge
        ↓
Backend (Rust)
```

Since you know Rust and want a desktop app, I would choose:

- **Frontend:** React + TypeScript
    
- **Desktop Shell:** Tauri
    
- **Backend Logic:** Rust
    

---

# 2) Frontend UI → React + TypeScript

Since your app is UI-heavy (editor, themes, panels, settings), Rust alone is painful for UI.

- [x] Use:
- [React](https://react.dev?utm_source=chatgpt.com)
- [TypeScript](https://www.typescriptlang.org?utm_source=chatgpt.com)
    

Why?

Because your app needs:

- sidebars
    
- draggable panels
    
- live theme updates
    
- settings panel
    
- markdown rendering
    
- file explorer
    

React is excellent for this.

---

# 3) Editor (MOST IMPORTANT PART)

This is the heart of your app.

Do **NOT** build a text editor from scratch.

Use a professional editor engine.


### ProseMirror / TipTap (Notion-like)

Use Tiptap (built on ProseMirror).

Better if you want:

- Notion-style block editing
    
- drag blocks
    
- inline widgets
    
- covers
    
- icons
    
- slash commands
    

Since you want **Obsidian + Notion**, I actually recommend:

## Use Tiptap instead of CodeMirror

Because Notion-like UX is hard in CodeMirror.

---

# 4) Markdown Support (100%)

Use:

- [markdown-it](https://markdown-it.github.io?utm_source=chatgpt.com) or
    
- [remark](https://remark.js.org?utm_source=chatgpt.com)
    

Need support for:

- headings
    
- code blocks
    
- callouts
    
- tables
    
- blockquotes
    
- task lists
    
- links
    
- embeds
    
- images
    
- math
    
- mermaid diagrams
    

Also support Obsidian features:

```md
[[Internal Links]]
![[Embeds]]
#tags
^blocks
```

---

# 5) File Storage

Since you want Obsidian-style local vaults:

Store notes as:

```text
Vault/
 ├── Notes/
 │    ├── AI.md
 │    ├── Linux.md
 ├── Assets/
 │    ├── image1.png
 ├── settings.json
 └── theme.json
```

Rust handles:

- file read/write
    
- indexing
    
- search
    
- autosave
    

Use Rust crates:

- [Serde](https://serde.rs?utm_source=chatgpt.com) → JSON
    
- [Tokio](https://tokio.rs?utm_source=chatgpt.com) → async
    
- [Walkdir](https://docs.rs/walkdir/latest/walkdir/?utm_source=chatgpt.com) → scan folders
    

---

# 6) Search Engine (VERY IMPORTANT)

You asked for:

- global word search
    
- file search
    

Use Rust search engine:

## Tantivy

Use [Tantivy](https://github.com/quickwit-oss/tantivy?utm_source=chatgpt.com).

Why?

Fast full-text search in Rust.

It can index:

- note title
    
- note body
    
- tags
    
- headings
    

Example searches:

```text
AI
tag:linux
header:DevOps
```

This gives Obsidian-level search.

---

# 7) Theme System (Your BIG feature)

This is your unique selling point.

You don’t want:

```text
Theme A
Theme B
Theme C
```

You want:

**User creates their own theme.**

Amazing idea.

Make every UI component use CSS variables.

Example:

```css
:root {
  --bg-primary: #101114;
  --sidebar-bg: #16181d;
  --header-bg: #20242d;
  --text-color: white;
  --tab-active: blue;
}
```

Then user changes them via settings UI.

Theme editor sections:

### Background

- gradient
    
- solid
    
- image
    

### Sidebar

- color
    
- transparency
    
- blur
    

### Header

- color
    
- shadow
    

### Tabs

- active color
    
- hover color
    

### Editor

- cursor color
    
- selection color
    
- text color
    

### Panels

- outline color
    
- border radius
    

This gives **Zen Browser style customization**.

---

# 8) Covers + Icons (Notion style)

Each note metadata:

```yaml
---
icon: 📘
cover: /assets/covers/space.jpg
tags:
  - ai
---
```

Then render:

```text
┌────────────────────────────┐
│       COVER IMAGE         │
└────────────────────────────┘
📘 AI Notes
```

Use drag/drop upload.

---

# 9) Outline Panel (Right Sidebar)

You want:

```text
# Introduction
## Setup
## Search
### Tantivy
```

When user opens note:

Parse headings.

Example parser output:

```json
[
  {"level":1,"title":"Intro"},
  {"level":2,"title":"Setup"}
]
```

Then right panel shows clickable outline.

Can use:

- markdown AST parser
    
- regex
    
- remark parser
    

---

# 10) Backlinks (You should add this)

Since you want Obsidian competitor, add:

```md
[[Rust]]
```

Then if note links to Rust:

Show:

```text
Backlinks:
- AI Notes
- Learning Systems
```

Huge feature.

---

# 11) Graph View (Optional but powerful)

Visualize notes as graph:

```text
AI ---- ML
 |       |
Rust -- DevOps
```

Use:

- [D3.js](https://d3js.org?utm_source=chatgpt.com)  
    or
    
- [React Flow](https://reactflow.dev?utm_source=chatgpt.com)
    

---

# 12) Plugin System (Future)

Obsidian became huge because of plugins.

Later allow plugins:

Example:

```rust
trait Plugin {
    fn load();
    fn commands();
}
```

Or JS plugins.

Not first version.

---

# 13) Rust Crates I Recommend

Use these:

|Purpose|Tool|
|---|---|
|Desktop|Tauri|
|Serialization|Serde|
|Search|Tantivy|
|Async|Tokio|
|File watching|Notify|
|Markdown parsing|Pulldown-cmark|
|Error handling|Anyhow|

Links:

- [Notify crate](https://docs.rs/notify/latest/notify/?utm_source=chatgpt.com)
    
- [pulldown-cmark](https://github.com/pulldown-cmark/pulldown-cmark?utm_source=chatgpt.com)
    
- [Anyhow](https://docs.rs/anyhow/latest/anyhow/?utm_source=chatgpt.com)
    

---

# 14) Suggested Architecture

```text
app/
 ├── src/                  (React)
 │   ├── editor/
 │   ├── sidebar/
 │   ├── theme/
 │   └── search/
 │
 ├── src-tauri/           (Rust)
 │   ├── search/
 │   ├── vault/
 │   ├── markdown/
 │   └── commands/
```

---

# 15) My recommendation for MVP (Version 1)

Don’t build everything at once.

Phase 1:

✅ open vault  
✅ file explorer  
✅ markdown editor  
✅ save notes  
✅ search notes

Phase 2:

✅ custom themes  
✅ text colors  
✅ highlighter  
✅ cover images  
✅ icons

Phase 3:

✅ backlinks  
✅ graph view  
✅ plugins  
✅ sync

---

# What you need to learn besides Rust

Here’s the honest list:

### Must learn

- React
    
- TypeScript
    
- HTML/CSS
    
- Tauri
    
- State management (Zustand/Redux)
    

I recommend [Zustand](https://zustand-demo.pmnd.rs?utm_source=chatgpt.com) for state management.

### Nice to learn

- Markdown AST
    
- Editor architecture
    
- UI/UX design
    
- Desktop packaging
    

---

If I were building your app, my stack would be exactly:

```text
Frontend:
- React
- TypeScript
- Tiptap
- Tailwind CSS

Backend:
- Rust
- Tauri
- Tantivy
- Tokio
```

That stack gives you the best chance to build your “ultimate Obsidian + Notion” app.
