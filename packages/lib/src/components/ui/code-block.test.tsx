import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { useHighlightedCode } from "@/hooks/use-highlighted-code";
import { highlightCode } from "@/lib/highlighter";
import { expectAccessible } from "@/test/axe";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block";

const code = "const a = 1\n\nexport { a }\n";

describe("CodeBlock", () => {
  it("copies the code and says so", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle id="title">a.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent aria-labelledby="title">{code}</CodeBlockContent>
      </CodeBlock>,
    );
    expect(screen.getByRole("region", { name: "a.ts" }).tabIndex).toBe(0);
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(await navigator.clipboard.readText()).toBe(code);
    expect((await screen.findByText("Copied")).getAttribute("aria-live")).toBe("polite");
    await expectAccessible(container);
  });

  it("does not fail without a clipboard", async () => {
    const user = userEvent.setup();
    const clipboard = vi.spyOn(navigator, "clipboard", "get").mockReturnValue(undefined as never);
    render(<CodeBlockCopyButton value={code} />);
    await user.click(screen.getByRole("button", { name: "Copy" }));
    clipboard.mockRestore();
    expect(screen.queryByText("Copied")).toBeNull();
  });

  it("splits text into lines for the numbers, and keeps the empty ones", () => {
    const { container } = render(<CodeBlockContent lineNumbers>{code}</CodeBlockContent>);
    const lines = [...container.querySelectorAll("[data-slot=code-block-line]")];
    expect(lines.map((line) => line.textContent)).toEqual(["const a = 1", "\n", "export { a }"]);
  });
});

describe("highlighting", () => {
  function Highlighted({ language, value = code }: { language: string; value?: string }) {
    const lines = useHighlightedCode(value, language);
    return lines.map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>);
  }

  it("colors the code once the language has loaded, also when more is added", async () => {
    const { container, rerender } = render(<Highlighted language="ts" />);
    const getText = () =>
      [...container.querySelectorAll("[data-slot=code-block-line]")].map(
        (line) => line.textContent,
      );
    expect(getText()).toEqual(["const a = 1", "\n", "export { a }"]);
    await waitFor(() => expect(screen.getByText("const").style.color).toBe("var(--primary)"), {
      timeout: 10_000,
    });
    expect(getText()).toEqual(["const a = 1", "\n", "export { a }"]);
    rerender(<Highlighted language="ts" value={`${code}let b = "x"`} />);
    expect(getText()).toEqual(["const a = 1", "\n", "export { a }", 'let b = "x"']);
    expect(screen.getByText('"x"').style.color).toBe("var(--code-string)");
  });

  it("leaves languages alone that it does not know", async () => {
    expect(await highlightCode(code, "klingon")).toBeNull();
  });
});
