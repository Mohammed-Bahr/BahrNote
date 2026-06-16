import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";
import { CodeBlockLowlight } from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import { MathExtension } from "@aarkue/tiptap-math-extension";
import { Callout } from "./extensions/Callout";
import { InternalLink } from "./extensions/InternalLink";
import { Tag } from "./extensions/Tag";

const lowlight = createLowlight(common);

export const editorExtensions = [
  StarterKit.configure({
    // Disable codeBlock from StarterKit since we use CodeBlockLowlight
    codeBlock: false,
  }),
  Placeholder.configure({
    placeholder: "Start writing...",
  }),
  Highlight.configure({
    multicolor: true,
  }),
  TextStyle,
  Color,
  Link.configure({
    openOnClick: false,
  }),
  Image,
  TaskList,
  TaskItem.configure({
    nested: true,
  }),
  // Tables
  Table.configure({
    resizable: true,
  }),
  TableRow,
  TableHeader,
  TableCell,
  // Code blocks with syntax highlighting
  CodeBlockLowlight.configure({
    lowlight,
  }),
  // Math (LaTeX)
  MathExtension.configure({
    evaluation: false,
    addInlineMath: true,
  }),
  // Custom Obsidian-style extensions
  Callout,
  InternalLink,
  Tag,
];
