import { Mark, mergeAttributes } from "@tiptap/core";

export interface TagOptions {
  HTMLAttributes: Record<string, unknown>;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    tag: {
      /** Toggle a tag mark on the selection */
      setTag: () => ReturnType;
      /** Remove tag mark */
      unsetTag: () => ReturnType;
    };
  }
}

export const Tag = Mark.create<TagOptions>({
  name: "tag",

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  inclusive: false,

  parseHTML() {
    return [
      {
        tag: "span[data-tag]",
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      mergeAttributes(HTMLAttributes, {
        "data-tag": "",
        class: "tag",
      }),
      0,
    ];
  },

  addCommands() {
    return {
      setTag:
        () =>
        ({ commands }) => {
          return commands.setMark(this.name);
        },
      unsetTag:
        () =>
        ({ commands }) => {
          return commands.unsetMark(this.name);
        },
    };
  },
});
