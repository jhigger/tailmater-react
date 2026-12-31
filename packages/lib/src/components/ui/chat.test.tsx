import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "./attachment";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "./bubble";
import { Marker, MarkerContent, MarkerIcon } from "./marker";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } from "./message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller";
import { Spinner } from "./spinner";

describe("Message and Bubble", () => {
  it("are read in order, with the sender first", async () => {
    const { container } = render(
      <Message align="end">
        <MessageAvatar aria-hidden>A</MessageAvatar>
        <MessageContent>
          <MessageHeader>Ana</MessageHeader>
          <BubbleGroup>
            <Bubble>
              <BubbleContent>Hello</BubbleContent>
            </Bubble>
            <Bubble>
              <BubbleContent>Are you there?</BubbleContent>
              <BubbleReactions role="img" aria-label="One thumbs up">
                👍
              </BubbleReactions>
            </Bubble>
          </BubbleGroup>
          <MessageFooter>Delivered</MessageFooter>
        </MessageContent>
      </Message>,
    );
    expect(container.textContent).toBe("AAnaHelloAre you there?👍Delivered");
    await expectAccessible(container);
  });

  it("can be a button", async () => {
    const onClick = vi.fn();
    render(
      <Bubble>
        <BubbleContent render={<button type="button" onClick={onClick} />}>
          What is new?
        </BubbleContent>
      </Bubble>,
    );
    const button = screen.getByRole("button", { name: "What is new?" });
    expect(button.getAttribute("data-slot")).toBe("bubble-content");
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("Attachment", () => {
  it("opens and removes with separate buttons", async () => {
    const onOpen = vi.fn();
    const onRemove = vi.fn();
    const { container } = render(
      <Attachment state="error">
        <AttachmentMedia />
        <AttachmentContent>
          <AttachmentTitle>report.pdf</AttachmentTitle>
          <AttachmentDescription>Too large</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove report.pdf" onClick={onRemove} />
        </AttachmentActions>
        <AttachmentTrigger aria-label="Open report.pdf" onClick={onOpen} />
      </Attachment>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Remove report.pdf" }));
    expect(onOpen).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Open report.pdf" }));
    expect(onOpen).toHaveBeenCalledOnce();
    expect(onRemove).toHaveBeenCalledOnce();
    await expectAccessible(container);
  });
});

describe("Marker", () => {
  it("is read without its icon", async () => {
    const { container } = render(
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Ana is typing</MarkerContent>
      </Marker>,
    );
    expect(screen.getByRole("status").textContent).toBe("Ana is typing");
    expect(screen.queryByRole("progressbar")).toBeNull();
    await expectAccessible(container);
  });
});

describe("MessageScroller", () => {
  beforeEach(() => {
    // jsdom has neither.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    Element.prototype.scrollTo = vi.fn();
    return () => vi.unstubAllGlobals();
  });

  it("is a named region with a log that announces new messages", async () => {
    const { container } = render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport aria-label="Chat with Ana">
            <MessageScrollerContent>
              <MessageScrollerItem messageId="1">Hello</MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const region = screen.getByRole("region", { name: "Chat with Ana" });
    expect(region.tabIndex).toBe(0);
    expect(region.contains(screen.getByRole("log"))).toBe(true);
    expect(screen.getByRole("log").getAttribute("aria-relevant")).toBe("additions");
    await expectAccessible(container);
  });

  it("hides its button when there is nothing to scroll to", () => {
    render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent />
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const button = screen.getByText("Scroll to end").closest("button");
    expect(button?.hasAttribute("inert")).toBe(true);
    expect(button?.tabIndex).toBe(-1);
  });
});
