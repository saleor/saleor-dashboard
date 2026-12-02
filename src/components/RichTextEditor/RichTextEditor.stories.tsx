import { type OutputData } from "@editorjs/editorjs";
import { type EditorCore } from "@react-editor-js/core";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ComponentProps, type ComponentType, useRef, useState } from "react";
import { expect, fn, userEvent, waitFor } from "storybook/test";

import fixtures from "./fixtures.json";
import RichTextEditor from "./RichTextEditor";
import { RichTextEditorClamp } from "./RichTextEditorClamp";

const defaultValue = fixtures.richTextEditor as unknown as OutputData;

type Props = ComponentProps<typeof RichTextEditor>;

const layout: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    alignItems: "flex-start",
    gap: 24,
  },
  editor: {
    flex: 1,
    minWidth: 0,
  },
  preview: {
    flex: "0 0 320px",
    position: "sticky",
    top: 24,
    border: "1px solid rgba(128, 128, 128, 0.3)",
    borderRadius: 8,
    overflow: "hidden",
  },
  previewTitle: {
    fontFamily: "monospace",
    fontSize: 12,
    fontWeight: 600,
    padding: "8px 12px",
    borderBottom: "1px solid rgba(128, 128, 128, 0.3)",
    opacity: 0.7,
  },
  pre: {
    margin: 0,
    padding: 12,
    fontSize: 11,
    lineHeight: 1.5,
    maxHeight: 480,
    overflow: "auto",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
};

// Wraps the editor with a live preview of the saved EditorJS blocks. The editor's
// onChange fires on every edit, so the panel mirrors exactly what gets persisted —
// handy for inspecting block shapes (e.g. the table block) while editing.
const EditorWithLivePreview = (args: Props): React.ReactElement => {
  const ref = useRef(null);
  const [data, setData] = useState<OutputData | undefined>(args.defaultValue);

  return (
    <div style={layout.container}>
      <div style={layout.editor}>
        <RichTextEditor {...args} editorRef={ref} onChange={setData} />
      </div>
      <aside style={layout.preview}>
        <div style={layout.previewTitle}>Live blocks</div>
        <pre style={layout.pre}>
          {data?.blocks?.length
            ? JSON.stringify(data.blocks, null, 2)
            : "// Start typing to see blocks"}
        </pre>
      </aside>
    </div>
  );
};

const meta: Meta<typeof RichTextEditor> = {
  title: "Components/RichTextEditor",
  component: RichTextEditor,
  decorators: [
    (Story: ComponentType) => (
      <div style={{ maxWidth: 1100, padding: 24 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    name: "rich-text-editor",
    label: "Description",
    disabled: false,
    error: false,
  },
  argTypes: {
    editorRef: { table: { disable: true } },
    onChange: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onInitialize: { table: { disable: true } },
  },
  render: (args: Props): React.ReactElement => <EditorWithLivePreview {...args} />,
};

export default meta;

type Story = StoryObj<typeof RichTextEditor>;

export const Empty: Story = {};

export const WithContent: Story = {
  args: {
    defaultValue,
  },
};

export const WithHelperText: Story = {
  args: {
    defaultValue,
    helperText: "Markdown is not supported. Use the toolbar instead.",
  },
};

export const Error: Story = {
  args: {
    defaultValue,
    error: true,
    helperText: "This field is required",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue,
    disabled: true,
  },
};

export const NoLabel: Story = {
  args: {
    defaultValue,
    label: "",
  },
};

const linkedParagraph: OutputData = {
  blocks: [
    {
      id: "linked-paragraph",
      type: "paragraph",
      data: { text: 'Visit <a href="https://saleor.io">Saleor</a> website' },
    },
  ],
};

const savedParagraph = (text: string): OutputData["blocks"] => [
  { id: "linked-paragraph", type: "paragraph", data: { text } },
];

// Selects the link text and fires the mouseup Editor.js opens its inline toolbar on.
const selectLink = async (canvasElement: HTMLElement): Promise<void> => {
  const link = await waitFor(() => {
    const element = canvasElement.querySelector(".ce-paragraph a");

    if (!element) {
      throw new globalThis.Error("Link not rendered yet");
    }

    return element;
  });
  const range = document.createRange();

  range.selectNodeContents(link);
  window.getSelection()?.removeAllRanges();
  window.getSelection()?.addRange(range);
  link.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
};

const findInlineTool = (canvasElement: HTMLElement, name: string): Promise<HTMLElement> =>
  waitFor(() => {
    const element = canvasElement.ownerDocument.querySelector<HTMLElement>(
      `.ce-popover--inline [data-item-name="${name}"]`,
    );

    if (!element) {
      throw new globalThis.Error(`Inline tool "${name}" not shown`);
    }

    return element;
  });

const clickInlineTool = async (canvasElement: HTMLElement, name: string): Promise<void> => {
  await userEvent.click(await findInlineTool(canvasElement, name));
};

// The same value forms send to the API: EditorCore.save() output.
const savedBlocks = async (args: Props): Promise<OutputData["blocks"]> => {
  const onInitialize = args.onInitialize as ReturnType<typeof fn>;
  const editor = onInitialize.mock.calls[0][0] as EditorCore;

  return (await editor.save()).blocks;
};

type PlayContext = { args: Props; canvasElement: HTMLElement };

export const LinkOpensInNewTab: Story = {
  args: {
    defaultValue: linkedParagraph,
    onInitialize: fn(),
  },
  play: async ({ args, canvasElement }: PlayContext) => {
    // Arrange
    await selectLink(canvasElement);

    // Act
    await clickInlineTool(canvasElement, "linkTarget");

    // Assert
    await expect(await savedBlocks(args)).toEqual(
      savedParagraph('Visit <a href="https://saleor.io" target="_blank">Saleor</a> website'),
    );
  },
};

export const LinkOpensInSameTabAgain: Story = {
  args: {
    defaultValue: {
      blocks: savedParagraph(
        'Visit <a href="https://saleor.io" target="_blank">Saleor</a> website',
      ),
    },
    onInitialize: fn(),
  },
  play: async ({ args, canvasElement }: PlayContext) => {
    // Arrange
    await selectLink(canvasElement);

    // Act
    await clickInlineTool(canvasElement, "linkTarget");

    // Assert
    await expect(await savedBlocks(args)).toEqual(
      savedParagraph('Visit <a href="https://saleor.io">Saleor</a> website'),
    );
  },
};

export const BoldKeepsLink: Story = {
  args: {
    defaultValue: linkedParagraph,
    onInitialize: fn(),
  },
  play: async ({ args, canvasElement }: PlayContext) => {
    // Arrange
    await selectLink(canvasElement);

    // Act
    await clickInlineTool(canvasElement, "bold");

    // Assert
    await expect(await savedBlocks(args)).toEqual(
      savedParagraph('Visit <a href="https://saleor.io"><b>Saleor</b></a> website'),
    );
  },
};

const longDescription: OutputData = {
  blocks: Array.from({ length: 12 }, (_, index) => ({
    id: `paragraph-${index}`,
    type: "paragraph",
    data: { text: `Paragraph ${index + 1}` },
  })),
};

// Product description wraps the editor in a clamp that expands while focused.
// Editor.js moves focus into the "Convert to" search input, and clicking an
// item (not focusable) blurs it with no relatedTarget. The field must stay open.
export const ClampedConvertKeepsFieldOpen: Story = {
  args: {
    defaultValue: longDescription,
    onInitialize: fn(),
  },
  render: (args: Props): React.ReactElement => (
    <RichTextEditorClamp tall>
      <RichTextEditor {...args} />
    </RichTextEditorClamp>
  ),
  play: async ({ args, canvasElement }: PlayContext) => {
    // Arrange
    const paragraph = await waitFor(() => {
      const element = canvasElement.querySelectorAll<HTMLElement>(".ce-paragraph")[2];

      if (!element) {
        throw new globalThis.Error("Paragraph not rendered yet");
      }

      return element;
    });

    await userEvent.click(paragraph);

    const range = document.createRange();

    range.selectNodeContents(paragraph);
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    paragraph.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));

    await clickInlineTool(canvasElement, "convert-to");

    const listItem = await findInlineTool(canvasElement, "list");

    // In a browser the collapse clips the item before the click lands, so
    // record whether the field collapsed at any point during the click.
    let collapsed = false;
    const watcher = new MutationObserver(() => {
      collapsed ||= !!canvasElement.querySelector('[data-test-id="rich-text-show-all"]');
    });

    watcher.observe(canvasElement, { childList: true, subtree: true });

    // Act
    await userEvent.click(listItem);
    watcher.disconnect();

    // Assert
    await expect(collapsed).toBe(false);
    await waitFor(async () => expect((await savedBlocks(args))[2].type).toBe("list"));
  },
};
