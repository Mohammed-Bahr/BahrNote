import { Mark, mergeAttributes } from "@tiptap/core";

export interface InternalLinkOptions {
  /** Callback when an internal link is clicked */
  onNavigate: (target: string) => void;
  HTMLAttributes: Record<string, unknown>;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    internalLink: {
      /** Set an internal link ([[Target]]) */
      setInternalLink: (target: string) => ReturnType;
      /** Remove the internal link mark */
      unsetInternalLink: () => ReturnType;
    };
  }
}

export const InternalLink = Mark.create<InternalLinkOptions>({
  name: "internalLink",

  addOptions() {
    return {
      onNavigate: () => {},
      HTMLAttributes: {},
    };
  },

  inclusive: false,

  addAttributes() {
    return {
      target: {
        default: null,
        parseHTML: (el) => el.getAttribute("data-target"),
        renderHTML: (attrs) => ({ "data-target": attrs.target as string }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "span[data-internal-link]",
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      mergeAttributes(HTMLAttributes, {
        "data-internal-link": "",
        class: "internal-link",
        "data-target": HTMLAttributes.target as string,
      }),
      0,
    ];
  },

  addCommands() {
    return {
      setInternalLink:
        (target: string) =>
        ({ commands }) => {
          return commands.setMark(this.name, { target });
        },
      unsetInternalLink:
        () =>
        ({ commands }) => {
          return commands.unsetMark(this.name);
        },
    };
  },
});
