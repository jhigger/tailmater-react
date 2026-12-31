import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  Icon,
} from "@tailmater/react";
import { useHighlightedCode } from "@tailmater/react/highlight";

import { Demo } from "./Showcase";

const example = `import { Button, Icon } from "@tailmater/react";

// Opens an empty note
export function NewNote({ size = 24, onOpen }: NewNoteProps) {
  return (
    <Button variant="secondary" onClick={() => onOpen(true)}>
      <Icon>add</Icon>
      New note
    </Button>
  );
}
`;

const changes = [
  { text: "export function Save() {" },
  { text: '  return <Button variant="outline">Save</Button>;', variant: "removed" },
  { text: "  return <Button>Save</Button>;", variant: "added" },
  { text: "}" },
] as const;

const install = "npm install @tailmater/react";

const error = `TypeError: Cannot read properties of undefined
    at NewNote (new-note.tsx:5:12)`;

export function CodeDemos() {
  const exampleLines = useHighlightedCode(example, "tsx");
  const changedLines = useHighlightedCode(changes.map(({ text }) => text).join("\n"), "tsx");
  const installLines = useHighlightedCode(install, "bash");

  return (
    <Demo title="Code blocks" className="flex w-[560px] max-w-full flex-col gap-6">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle id="code-example">
            <Icon>code</Icon>
            new-note.tsx
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={example} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent aria-labelledby="code-example" lineNumbers>
          {exampleLines.map((line, index) => (
            <CodeBlockLine key={index} variant={index === 5 ? "highlighted" : "default"}>
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
        <CodeBlockFooter>Line 6 opens the note</CodeBlockFooter>
      </CodeBlock>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle id="code-changes">Changes in save.tsx</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent aria-labelledby="code-changes" lineNumbers startLine={12}>
          {changedLines.map((line, index) => {
            const change = changes[index];
            return (
              <CodeBlockLine
                key={index}
                variant={change && "variant" in change ? change.variant : "default"}
              >
                {line}
              </CodeBlockLine>
            );
          })}
        </CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockContent aria-label="Install command">
          {installLines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
        <CodeBlockActions>
          <CodeBlockCopyButton value={install} />
        </CodeBlockActions>
      </CodeBlock>
      <CodeBlock variant="destructive">
        <CodeBlockHeader>
          <CodeBlockTitle id="code-error">Error</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent aria-labelledby="code-error" wrap>
          {error}
        </CodeBlockContent>
      </CodeBlock>
    </Demo>
  );
}
