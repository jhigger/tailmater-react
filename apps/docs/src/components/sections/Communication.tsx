import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  AspectRatio,
  Badge,
  Button,
  CircularProgress,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Icon,
  IconButton,
  Kbd,
  KbdGroup,
  Meter,
  MeterLabel,
  MeterValue,
  NavigationItem,
  NotificationBadge,
  Progress,
  ProgressLabel,
  ProgressValue,
  RichTooltip,
  RichTooltipAction,
  RichTooltipActions,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
  Shape,
  Skeleton,
  Spinner,
  toast,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tailmater/react";
import { Demo, Section } from "../Showcase";
import { ChatDemos } from "../ChatDemos";
import { landscapes, getPicture } from "./shared";

function ToastButtons() {
  return (
    <>
      <Button
        variant="secondary"
        onClick={() =>
          toast.add({
            description: "Conversation archived",
            actionProps: {
              children: "Undo",
              onClick: () => toast.add({ description: "Conversation restored" }),
            },
          })
        }
      >
        Show toast
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "error",
            priority: "high",
            title: "Message not sent",
            description: "Check your connection and try again.",
          })
        }
      >
        Show error
      </Button>
    </>
  );
}

export function CommunicationSection() {
  return (
    <Section id="communication" title="Communication">
      <Demo title="Progress indicators" framed className="flex w-72 flex-col gap-6 p-10">
        <Progress aria-label="Loading messages" value={null} />
        <Progress value={60}>
          <ProgressLabel>Uploading photo</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress shape="wavy" aria-label="Loading albums" value={null} />
        <Progress shape="wavy" aria-label="Uploading album" value={60} />
        <Progress shape="wavy" thickness={8} aria-label="Uploading video" value={60} />
        <Progress thickness={8} aria-label="Restoring backup" value={60} />
        <div className="grid grid-cols-3 place-items-center gap-6">
          <CircularProgress aria-label="Loading contacts" />
          <CircularProgress aria-label="Downloading update" value={60} />
          <CircularProgress thickness={8} aria-label="Installing update" value={60} />
          <CircularProgress shape="wavy" aria-label="Loading playlists" />
          <CircularProgress shape="wavy" aria-label="Downloading album" value={60} />
          <CircularProgress shape="wavy" thickness={8} aria-label="Exporting video" value={60} />
        </div>
      </Demo>

      <Demo title="Meter" framed className="flex w-72 flex-col gap-6 p-10">
        <Meter value={38}>
          <MeterLabel>Memory</MeterLabel>
          <MeterValue />
        </Meter>
        <Meter
          variant="destructive"
          thickness={8}
          locale="en"
          max={15}
          value={14.2}
          format={{ style: "unit", unit: "gigabyte" }}
        >
          <MeterLabel>Storage almost full</MeterLabel>
          <MeterValue />
        </Meter>
      </Demo>

      <Demo
        title="Loading indicators"
        framed
        className="flex w-72 flex-col items-center gap-6 p-10"
      >
        <div className="flex gap-6">
          <Spinner aria-label="Loading messages" />
          <Spinner contained aria-label="Refreshing messages" />
        </div>
        <Button disabled>
          <Spinner aria-hidden />
          Checking for updates
        </Button>
      </Demo>
      <Demo title="Toast (snackbar)" framed className="flex flex-col gap-4 p-10">
        <ToastButtons />
      </Demo>

      <Demo title="Alerts" className="flex w-[480px] max-w-full flex-col gap-4">
        <Alert>
          <Icon>info</Icon>
          <AlertTitle>A new version is available</AlertTitle>
          <AlertDescription>It has faster search and fixes for offline maps.</AlertDescription>
          <AlertAction>
            <Button variant="ghost">Update</Button>
          </AlertAction>
        </Alert>
        <Alert variant="destructive">
          <Icon>error</Icon>
          <AlertTitle>Your payment did not go through</AlertTitle>
          <AlertDescription>
            Check the number of your card, or <a href="#communication">use another one</a>.
          </AlertDescription>
        </Alert>
        <Alert>
          <AlertDescription>You are reading an older version of this page.</AlertDescription>
        </Alert>
      </Demo>

      <Demo title="Skeleton" framed className="flex w-72 max-w-full flex-col gap-4 p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex grow flex-col gap-2">
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="h-3 w-2/5" />
          </div>
        </div>
        <Skeleton className="h-36 rounded-(--corner-medium)" />
        <Skeleton className="h-4" />
        <Skeleton className="h-4 w-4/5" />
      </Demo>

      <Demo title="Empty" className="flex w-[720px] max-w-full flex-wrap gap-4">
        <Empty className="min-w-72 border">
          <EmptyHeader>
            <EmptyMedia>
              <Shape shape="cookie-9" className="size-28 [--icon-size:3rem]">
                <Icon>photo_library</Icon>
              </Shape>
            </EmptyMedia>
            <EmptyTitle>No photos yet</EmptyTitle>
            <EmptyDescription>Photos you add show up here, on all your devices.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Add photos</Button>
            <Button variant="ghost">Import from another app</Button>
          </EmptyContent>
        </Empty>
        <Empty className="min-w-72 border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon>search_off</Icon>
            </EmptyMedia>
            <EmptyTitle>No results</EmptyTitle>
            <EmptyDescription>
              Try a shorter word, or <a href="#communication">look in all albums</a>.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Demo>

      <Demo title="Badges" className="flex flex-col items-start gap-2">
        {(["default", "secondary", "destructive", "outline"] as const).map((variant) => (
          <Badge key={variant} variant={variant} className="capitalize">
            {variant}
          </Badge>
        ))}
      </Demo>

      <Demo title="Hover card" className="max-w-72">
        <p>
          Photo by{" "}
          <HoverCard>
            <HoverCardTrigger href="#communication" className="text-primary underline">
              Ana Reyes
            </HoverCardTrigger>
            <HoverCardContent className="flex flex-col gap-3">
              <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-(--corner-small)">
                <img
                  src={getPicture(landscapes[1].colors)}
                  alt=""
                  className="size-full object-cover"
                />
              </AspectRatio>
              <p>Takes photos of forests and mountains.</p>
            </HoverCardContent>
          </HoverCard>
        </p>
      </Demo>

      <Demo title="Keys" className="flex flex-wrap items-center gap-4">
        <p className="flex items-center gap-2">
          Search
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </p>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
          <TooltipContent>
            Save the photo <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
      </Demo>

      <Demo title="Rich tooltips" className="flex flex-wrap items-center gap-4">
        <RichTooltip>
          <RichTooltipTrigger render={<IconButton aria-label="Paint tool" />}>
            <Icon>brush</Icon>
          </RichTooltipTrigger>
          <RichTooltipContent>
            <RichTooltipTitle>Paint tool</RichTooltipTitle>
            <RichTooltipDescription>
              Add annotations and highlights with the paint tool.
            </RichTooltipDescription>
            <RichTooltipActions>
              <RichTooltipAction>Learn more</RichTooltipAction>
            </RichTooltipActions>
          </RichTooltipContent>
        </RichTooltip>
        <RichTooltip persistent>
          <RichTooltipTrigger render={<Button variant="outline" />}>Permissions</RichTooltipTrigger>
          <RichTooltipContent>
            <RichTooltipTitle>Permissions</RichTooltipTitle>
            <RichTooltipDescription>
              Add and remove members and give them roles. Visit{" "}
              <a href="#communication">permission settings</a> for details.
            </RichTooltipDescription>
            <RichTooltipActions>
              <RichTooltipAction>Request access</RichTooltipAction>
              <RichTooltipAction>Not now</RichTooltipAction>
            </RichTooltipActions>
          </RichTooltipContent>
        </RichTooltip>
      </Demo>
      <Demo title="Notification badges" framed className="flex gap-8 p-10">
        <NavigationItem
          href="#communication"
          icon={<Icon>mail</Icon>}
          badge={<NotificationBadge label="More than 999 unread emails">999+</NotificationBadge>}
        >
          Mail
        </NavigationItem>
        <NavigationItem
          href="#communication"
          icon={<Icon>chat_bubble</Icon>}
          badge={<NotificationBadge label="1 unread message">1</NotificationBadge>}
        >
          Chat
        </NavigationItem>
        <NavigationItem
          href="#communication"
          icon={<Icon>groups</Icon>}
          badge={<NotificationBadge label="New activity" />}
        >
          Rooms
        </NavigationItem>
      </Demo>

      <ChatDemos />
    </Section>
  );
}
