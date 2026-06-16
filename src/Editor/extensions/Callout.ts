import { Node, mergeAttributes } from "@tiptap/core";

export type CalloutType = "note" | "tip" | "warning" | "danger" | "info" | "abstract" | "question" | "failure";

export interface CalloutOptions {
  types: CalloutType[];
  HTMLAttributes: Record<string, unknown>;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      setCallout: (type?: CalloutType) => ReturnType;
      toggleCallout: (type?: CalloutType) => ReturnType;
      unsetCallout: () => ReturnType;
    };
  }
}

export const Callout = Node.create<CalloutOptions>({
  name: "callout",

  addOptions() {
    return {
      types: ["note", "tip", "warning", "danger", "info", "abstract", "question", "failure"],
      HTMLAttributes: {},
    };
  },

  group: "block",

  content: "block+",

  defining: true,

  addAttributes() {
    return {
      type: {
        default: "note",
        parseHTML: (el) => el.getAttribute("data-callout-type") || "note",
        renderHTML: (attrs) => ({ "data-callout-type": attrs.type as string }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "div[data-callout-type]",
      },
    ];
  },

  renderHTML({ node, HTMLAttributes }) {
    const type = node.attrs.type as string;
    const emojiMap: Record<string, string> = {
      note: "📝",
      tip: "💡",
      warning: "⚠️",
      danger: "🚨",
      info: "ℹ️",
      abstract: "📋",
      question: "❓",
      failure: "❌",
    };
    const labelMap: Record<string, string> = {
      note: "Note",
      tip: "Tip",
      warning: "Warning",
      danger: "Danger",
      info: "Info",
      abstract: "Abstract",
      question: "Question",
      failure: "Failure",
    };
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        class: `callout callout-${type}`,
        "data-callout-type": type,
      }),
      [
        "div",
        { class: "callout-title" },
        [
          "span",
          { class: "callout-icon" },
          emojiMap[type] || "📝",
        ],
        [
          "span",
          { class: "callout-label" },
          labelMap[type] || type,
        ],
      ],
      [
        "div",
        { class: "callout-content" },
        0,
      ],
    ];
  },

  addCommands() {
    return {
      setCallout:
        (type) =>
        ({ commands }) => {
          return commands.wrapIn(this.name, { type: type || "note" });
        },
      toggleCallout:
        (type) =>
        ({ commands }) => {
          return commands.toggleWrap(this.name, { type: type || "note" });
        },
      unsetCallout:
        () =>
        ({ commands }) => {
          return commands.lift(this.name);
        },
    };
  },
});
