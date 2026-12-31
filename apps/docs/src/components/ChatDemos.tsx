import * as React from "react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
  Avatar,
  AvatarImage,
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Marker,
  MarkerContent,
  MarkerIcon,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  Spinner,
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
  XIcon,
  useMessageScroller,
} from "@tailmater/react";

import { Demo } from "./Showcase";

const images = `${import.meta.env.BASE_URL}src/img`;

type ChatMessage = { id: number; sender: "Ana" | "You"; texts: string[] };

const firstMessages: ChatMessage[] = [
  { id: 1, sender: "Ana", texts: ["Hi! Are we still on for Saturday?", "The weather looks great"] },
  { id: 2, sender: "You", texts: ["Yes! I will bring the camera"] },
  { id: 3, sender: "Ana", texts: ["Perfect. The path starts behind the old station."] },
  { id: 4, sender: "You", texts: ["How long is the walk?"] },
  {
    id: 5,
    sender: "Ana",
    texts: ["About three hours, with a break at the lake", "Take good shoes", "And some water"],
  },
];

const replies = ["Sounds good!", "See you there", "Let me check and tell you tonight."];

function ChatForm({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = React.useState("");
  const { scrollToEnd } = useMessageScroller();

  return (
    <form
      className="border-t border-border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        onSend(text);
        setText("");
        // People who scrolled up want to see what they sent.
        scrollToEnd();
      }}
    >
      <InputGroup>
        <InputGroupInput
          aria-label="Message to Ana"
          placeholder="Message"
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton type="submit" size="icon" aria-label="Send">
            <Icon>send</Icon>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

function ChatDemo() {
  const [messages, setMessages] = React.useState(firstMessages);
  const [isTyping, setIsTyping] = React.useState(false);

  React.useEffect(() => {
    if (!isTyping) return;
    const timer = setTimeout(() => {
      setIsTyping(false);
      setMessages((current) => [
        ...current,
        {
          id: current.length + 1,
          sender: "Ana",
          texts: [replies[current.length % replies.length]!],
        },
      ]);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isTyping]);

  return (
    <Demo title="Chat" framed className="flex h-[560px] w-[400px] max-w-full flex-col">
      <MessageScrollerProvider autoScroll defaultScrollPosition="end">
        <MessageScroller className="flex-1">
          <MessageScrollerViewport aria-label="Chat with Ana">
            <MessageScrollerContent className="p-4">
              <MessageScrollerItem>
                <Marker variant="separator">
                  <MarkerContent>Today</MarkerContent>
                </Marker>
              </MessageScrollerItem>
              {messages.map(({ id, sender, texts }) => (
                <MessageScrollerItem key={id} messageId={String(id)}>
                  <Message align={sender === "You" ? "end" : "start"}>
                    {sender === "Ana" && (
                      <MessageAvatar>
                        <Avatar size="sm">
                          <AvatarImage src={`${images}/avatar.png`} alt="" />
                        </Avatar>
                      </MessageAvatar>
                    )}
                    <MessageContent>
                      <MessageHeader className="sr-only">{sender}</MessageHeader>
                      <BubbleGroup>
                        {texts.map((line) => (
                          <Bubble key={line} variant={sender === "You" ? "default" : "muted"}>
                            <BubbleContent>{line}</BubbleContent>
                          </Bubble>
                        ))}
                      </BubbleGroup>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
              {isTyping && (
                <MessageScrollerItem>
                  <Marker>
                    <MarkerIcon>
                      <Spinner />
                    </MarkerIcon>
                    <MarkerContent>Ana is typing</MarkerContent>
                  </Marker>
                </MessageScrollerItem>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
        <ChatForm
          onSend={(text) => {
            setMessages([...messages, { id: messages.length + 1, sender: "You", texts: [text] }]);
            setIsTyping(true);
          }}
        />
      </MessageScrollerProvider>
    </Demo>
  );
}

const bubbleVariants = [
  "default",
  "secondary",
  "muted",
  "tinted",
  "outline",
  "ghost",
  "destructive",
] as const;

export function ChatDemos() {
  const [files, setFiles] = React.useState(["Route.pdf", "Packing list.docx"]);

  return (
    <>
      <ChatDemo />

      <Demo title="Messages and bubbles" className="flex w-[400px] max-w-full flex-col gap-6">
        <Message>
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarImage src={`${images}/avatar.png`} alt="" />
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Ana</MessageHeader>
            <Bubble variant="muted">
              <BubbleContent>I found a place to stay near the lake</BubbleContent>
              <BubbleReactions role="img" aria-label="Reactions: 2 hearts, 1 thumbs up">
                ❤️ 2 👍
              </BubbleReactions>
            </Bubble>
            <MessageFooter>10:24</MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <MessageHeader className="sr-only">You</MessageHeader>
            <Bubble>
              <BubbleContent render={<a href="#communication" />}>
                Looks great. Here is the map
              </BubbleContent>
            </Bubble>
            <MessageFooter>Read</MessageFooter>
          </MessageContent>
        </Message>
        <div className="flex flex-col items-start gap-2">
          {bubbleVariants.map((variant) => (
            <Bubble key={variant} variant={variant}>
              <BubbleContent className="capitalize">{variant}</BubbleContent>
            </Bubble>
          ))}
        </div>
      </Demo>

      <Demo title="Attachments" className="flex w-[400px] max-w-full flex-col items-start gap-4">
        <AttachmentGroup className="max-w-full">
          {["media.png", "media2.png", "goodash-react.jpg", "cover-goodash.jpg"].map((file) => (
            <Attachment key={file} orientation="vertical">
              <AttachmentMedia variant="image">
                <img src={`${images}/${file}`} alt="" loading="lazy" />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{file}</AttachmentTitle>
              </AttachmentContent>
              <AttachmentTrigger aria-label={`Open ${file}`} />
            </Attachment>
          ))}
        </AttachmentGroup>
        {files.map((file) => (
          <Attachment key={file} className="w-72">
            <AttachmentMedia>
              <Icon>description</Icon>
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{file}</AttachmentTitle>
              <AttachmentDescription>240 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                aria-label={`Remove ${file}`}
                onClick={() => setFiles(files.filter((other) => other !== file))}
              >
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
            <AttachmentTrigger aria-label={`Open ${file}`} />
          </Attachment>
        ))}
        <Attachment state="uploading" className="w-72">
          <AttachmentMedia>
            <Spinner aria-hidden />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Video of the lake.mp4</AttachmentTitle>
            <AttachmentDescription>Uploading</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="error" size="sm">
          <AttachmentMedia>
            <Icon>error</Icon>
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Photos.zip</AttachmentTitle>
            <AttachmentDescription>Too large</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment size="xs">
          <AttachmentMedia>
            <Icon>link</Icon>
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>example.com</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      </Demo>

      <Demo title="Markers" className="flex w-72 max-w-full flex-col gap-4">
        <Marker variant="separator">
          <MarkerContent>Yesterday</MarkerContent>
        </Marker>
        <Marker>
          <MarkerIcon>
            <Icon>search</Icon>
          </MarkerIcon>
          <MarkerContent>Looked at 4 places</MarkerContent>
        </Marker>
        <Marker>
          <MarkerIcon>
            <Spinner />
          </MarkerIcon>
          <MarkerContent className="shimmer">Reading the reviews</MarkerContent>
        </Marker>
        <Marker variant="border">
          <MarkerContent>
            Ana changed the title. <a href="#communication">Undo</a>
          </MarkerContent>
        </Marker>
      </Demo>

      <Demo title="Trace" className="w-80 max-w-full">
        <Trace>
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <Icon>search</Icon>
                </TraceIcon>
                <TraceTitle>Looked for places to stay</TraceTitle>
                <TraceDescription>3 s</TraceDescription>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              Found 4 places near the lake. Two of them have a free room on Saturday.
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <a href="#communication">
            <TraceLine>
              <TraceIcon>
                <Icon>map</Icon>
              </TraceIcon>
              <TraceTitle>Opened the map</TraceTitle>
            </TraceLine>
          </a>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine status="error">
                <TraceIcon>
                  <Icon>error</Icon>
                </TraceIcon>
                <TraceTitle>Could not load the weather</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>The service did not answer in time.</TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine status="running">
            <TraceIcon>
              <Spinner />
            </TraceIcon>
            <TraceTitle>Comparing the prices</TraceTitle>
          </TraceLine>
          <TraceLine status="pending">
            <TraceIcon>
              <Icon>radio_button_unchecked</Icon>
            </TraceIcon>
            <TraceTitle>Next: book a room</TraceTitle>
          </TraceLine>
        </Trace>
      </Demo>
    </>
  );
}
