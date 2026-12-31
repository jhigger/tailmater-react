import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertAction,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  AspectRatio,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  CardButton,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselItemContent,
  CarouselNext,
  CarouselPrevious,
  Checkbox,
  CheckboxGroup,
  ChipGroup,
  CircularProgress,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  DatePicker,
  DatePickerDialogContent,
  DateRangePickerDialogContent,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogHeaderAction,
  DialogTitle,
  DialogTrigger,
  DirectionProvider,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Fab,
  FabMenu,
  FabMenuContent,
  FabMenuItem,
  FabMenuTrigger,
  Field,
  FieldError,
  FieldDescription,
  FieldLabel,
  FilterChip,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Kbd,
  KbdGroup,
  InputChip,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemTrailing,
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  Meter,
  MeterLabel,
  MeterValue,
  NavigationBar,
  NavigationItem,
  NavigationRail,
  NavigationRailHeader,
  NavigationRailProvider,
  NavigationRailSection,
  NavigationRailTrigger,
  NotificationBadge,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  NumberField,
  PasswordField,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  ProgressLabel,
  ProgressValue,
  RadioGroup,
  RadioGroupItem,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  RichTooltip,
  RichTooltipAction,
  RichTooltipActions,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
  ScrollArea,
  ScrollBar,
  ScrollField,
  SearchAutocomplete,
  SearchAutocompleteBar,
  SearchAutocompleteInput,
  SearchBar,
  SearchInput,
  SearchResult,
  SearchResultCollection,
  SearchResultGroup,
  SearchResultLabel,
  SearchResults,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Shape,
  shapeNames,
  Sheet,
  SheetContent,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Slider,
  SliderLabel,
  SliderValue,
  Spinner,
  SplitButton,
  SplitButtonAction,
  SplitButtonTrigger,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextField,
  TextFieldGroup,
  toast,
  TimePicker,
  TimePickerDialogContent,
  Toaster,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TopAppBar,
  TopAppBarActions,
  TopAppBarHeading,
  TopAppBarSearch,
  TopAppBarSubtitle,
  TopAppBarTitle,
  cn,
  useScrolled,
  getShapePath,
} from "@tailmater/react";
import { createFileRoute } from "@tanstack/react-router";

import { ChartDemos } from "../components/ChartDemos";
import { ChatDemos } from "../components/ChatDemos";
import { CodeDemos } from "../components/CodeDemos";
import { NavigationMenuDemo } from "../components/NavigationMenuDemo";
import { OverflowDemo } from "../components/OverflowDemo";
import { QuestionnaireDemo } from "../components/QuestionnaireDemo";
import { SwipeDemo } from "../components/SwipeDemo";
import { Demo, Section } from "../components/Showcase";

const images = `${import.meta.env.BASE_URL}src/img`;

export const Route = createFileRoute("/")({
  component: Home,
  staticData: {
    title: "Components",
  },
});

function Home() {
  return (
    <>
      <div className="flex flex-col gap-12 md:gap-4">
        <Actions />
        <Communication />
        <Containment />
        <ChartDemos />
        <Navigation />
        <Selection />
        <TextInputs />
      </div>
      <Toaster />
    </>
  );
}

const buttons = [
  ["elevated", "Elevated"],
  ["default", "Filled"],
  ["secondary", "Tonal"],
  ["outline", "Outlined"],
  ["ghost", "Text"],
  ["destructive", "Destructive"],
] as const;

const buttonSizes = [
  ["sm", "Extra small"],
  ["default", "Small"],
  ["lg", "Medium"],
  ["xl", "Large"],
  ["2xl", "Extra large"],
] as const;

const splitButtons = [
  ["elevated", "sm"],
  ["default", "default"],
  ["secondary", "default"],
  ["outline", "lg"],
] as const;

const toggles = [
  ["filled", "Filled"],
  ["secondary", "Tonal"],
  ["outline", "Outlined"],
  ["elevated", "Elevated"],
] as const;

function Actions() {
  return (
    <Section id="actions" title="Actions" className="gap-12">
      <Demo title="Buttons" className="flex flex-col gap-8">
        {buttons.map(([variant, name]) => (
          <div key={variant} className="flex flex-wrap items-center gap-2">
            <Button variant={variant}>{name}</Button>
            <Button variant={variant}>
              <Icon>add</Icon>
              Icon
            </Button>
            <Button variant={variant} disabled>
              <Icon>add</Icon>
              Disabled
            </Button>
          </div>
        ))}
      </Demo>

      <Demo title="Button sizes and shapes" className="flex flex-col gap-8">
        {(["round", "square"] as const).map((shape) => (
          <div key={shape} className="flex flex-wrap items-center gap-4">
            {buttonSizes.map(([size, name]) => (
              <Button key={size} size={size} shape={shape}>
                <Icon>edit</Icon>
                {name}
              </Button>
            ))}
          </div>
        ))}
      </Demo>

      <div className="flex max-w-full flex-col gap-8">
        <Demo title="Floating action buttons (FABs)" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {(["default", "md", "lg"] as const).map((size) => (
              <Fab key={size} size={size} aria-label="Edit">
                <Icon>edit</Icon>
              </Fab>
            ))}
            {(["extended", "extended-md", "extended-lg"] as const).map((size) => (
              <Fab key={size} size={size}>
                <Icon>edit</Icon>
                Compose
              </Fab>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {(
              [
                "primary-container",
                "secondary-container",
                "tertiary-container",
                "primary",
                "secondary",
                "tertiary",
              ] as const
            ).map((variant) => (
              <Fab key={variant} variant={variant} aria-label={`Edit, ${variant}`}>
                <Icon>edit</Icon>
              </Fab>
            ))}
          </div>
        </Demo>

        <Demo title="FAB menus" className="flex min-h-24 flex-wrap items-center gap-4">
          {(
            [
              { variant: "primary-container", size: "default" },
              { variant: "secondary-container", size: "md" },
              { variant: "tertiary-container", size: "lg" },
            ] as const
          ).map((fab) => (
            <FabMenu key={fab.variant} variant={fab.variant}>
              <FabMenuTrigger size={fab.size} aria-label="Reply or forward">
                <Icon>reply</Icon>
              </FabMenuTrigger>
              <FabMenuContent>
                <FabMenuItem>
                  <Icon>reply</Icon>
                  Reply
                </FabMenuItem>
                <FabMenuItem>
                  <Icon>reply_all</Icon>
                  Reply all
                </FabMenuItem>
                <FabMenuItem>
                  <Icon>forward</Icon>
                  Forward
                </FabMenuItem>
              </FabMenuContent>
            </FabMenu>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Fab size="extended" />}>
              <Icon>reply</Icon>
              With a menu, for desktop
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Icon>reply</Icon>
                Reply
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon>reply_all</Icon>
                Reply all
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon>forward</Icon>
                Forward
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Demo>

        <Demo title="Icon buttons" className="flex flex-wrap items-center gap-2">
          {(["ghost", "default", "secondary", "outline"] as const).map((variant) => (
            <Tooltip key={variant}>
              <TooltipTrigger render={<IconButton variant={variant} aria-label="Settings" />}>
                <Icon>settings</Icon>
              </TooltipTrigger>
              <TooltipContent>Settings</TooltipContent>
            </Tooltip>
          ))}
        </Demo>

        <Demo title="Icon button sizes and widths" className="flex flex-col gap-4">
          {(["narrow", "default", "wide"] as const).map((width) => (
            <div key={width} className="flex flex-wrap items-center gap-4">
              {(["sm", "default", "lg", "xl"] as const).map((size) => (
                <IconButton
                  key={size}
                  variant="secondary"
                  size={size}
                  width={width}
                  aria-label={`Play, ${width} ${size}`}
                >
                  <Icon filled>play_arrow</Icon>
                </IconButton>
              ))}
            </div>
          ))}
        </Demo>

        <Demo title="Button groups" className="flex flex-col items-start gap-6">
          <ButtonGroup aria-label="Playback">
            <IconButton variant="secondary" aria-label="Previous">
              <Icon filled>skip_previous</Icon>
            </IconButton>
            <Button>
              <Icon filled>play_arrow</Icon>
              Play
            </Button>
            <IconButton variant="secondary" aria-label="Next">
              <Icon filled>skip_next</Icon>
            </IconButton>
          </ButtonGroup>
          <ToggleGroup aria-label="Meals" variant="filled" multiple defaultValue={["lunch"]}>
            <ToggleGroupItem value="breakfast">Breakfast</ToggleGroupItem>
            <ToggleGroupItem value="lunch">Lunch</ToggleGroupItem>
            <ToggleGroupItem value="dinner">Dinner</ToggleGroupItem>
          </ToggleGroup>
        </Demo>

        <Demo title="Connected button groups" className="flex flex-col items-start gap-6">
          <ToggleGroup
            aria-label="Size"
            spacing={0}
            variant="secondary"
            required
            defaultValue={["medium"]}
            className="w-full max-w-md"
          >
            <ToggleGroupItem value="small">Small</ToggleGroupItem>
            <ToggleGroupItem value="medium">Medium</ToggleGroupItem>
            <ToggleGroupItem value="big">Big</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            aria-label="Colors"
            spacing={0}
            variant="outline"
            shape="square"
            multiple
            defaultValue={["red", "yellow"]}
          >
            <ToggleGroupItem value="red">Red</ToggleGroupItem>
            <ToggleGroupItem value="green">Green</ToggleGroupItem>
            <ToggleGroupItem value="yellow">Yellow</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            aria-label="View"
            spacing={0}
            variant="filled"
            size="icon-lg"
            required
            defaultValue={["list"]}
          >
            <ToggleGroupItem value="list" aria-label="List">
              <Icon>view_list</Icon>
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="Grid">
              <Icon>grid_view</Icon>
            </ToggleGroupItem>
            <ToggleGroupItem value="map" aria-label="Map">
              <Icon>map</Icon>
            </ToggleGroupItem>
          </ToggleGroup>
        </Demo>

        <Demo title="Split buttons" className="flex flex-wrap items-center gap-4">
          {splitButtons.map(([variant, size]) => (
            <SplitButton key={variant} variant={variant} size={size}>
              <SplitButtonAction>
                <Icon>send</Icon>
                Send
              </SplitButtonAction>
              <DropdownMenu>
                <SplitButtonTrigger aria-label="More ways to send" />
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Icon>schedule_send</Icon>
                    Schedule
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon>drafts</Icon>
                    Save as draft
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SplitButton>
          ))}
        </Demo>

        <Demo title="Toggles" className="flex flex-wrap items-center gap-6">
          <div className="flex flex-wrap items-center gap-2">
            {toggles.map(([variant, name]) => (
              <Toggle key={variant} variant={variant} defaultPressed={variant === "secondary"}>
                <Icon>bookmark</Icon>
                {name}
              </Toggle>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Toggle size="icon" aria-label="Favorite" defaultPressed>
              <Icon>favorite</Icon>
            </Toggle>
            <Toggle size="icon" variant="filled" aria-label="Star" defaultPressed>
              <Icon>star</Icon>
            </Toggle>
            <Toggle size="icon" variant="outline" shape="square" aria-label="Bookmark">
              <Icon>bookmark</Icon>
            </Toggle>
          </div>
          <ToggleGroup
            aria-label="Text style"
            size="icon"
            variant="secondary"
            multiple
            defaultValue={["bold"]}
          >
            <ToggleGroupItem value="bold" aria-label="Bold">
              <Icon>format_bold</Icon>
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <Icon>format_italic</Icon>
            </ToggleGroupItem>
          </ToggleGroup>
        </Demo>
      </div>
    </Section>
  );
}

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

function Communication() {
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

const photoShapes = ["cookie-9", "heart", "clover-4", "arch", "soft-burst"] as const;

function ShapeDemo() {
  const [index, setIndex] = React.useState(0);

  return (
    <Demo title="Shapes" className="flex flex-wrap items-center gap-6">
      <div className="flex flex-col items-center gap-4">
        <Shape
          shape={photoShapes[index]!}
          className="size-40"
          render={<img src={`${images}/media.png`} alt="" />}
        />
        <Button variant="secondary" onClick={() => setIndex((index + 1) % photoShapes.length)}>
          Change the shape
        </Button>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Shape
          shape="circle"
          className="size-40 hover:[clip-path:var(--hover-shape)]!"
          style={{ "--hover-shape": getShapePath("flower") } as React.CSSProperties}
        >
          <Icon className="[--icon-size:3rem]">palette</Icon>
        </Shape>
        <p className="flex h-10 items-center type-body-medium">Morphs on hover</p>
      </div>
    </Demo>
  );
}

const landscapes = [
  { title: "Misty hills", year: 2025, colors: ["#fcd5ce", "#f08080", "#6d597a", "#355070"] },
  { title: "Pine forest", year: 2024, colors: ["#d8f3dc", "#fefae0", "#52b788", "#1b4332"] },
  { title: "Red desert", year: 2024, colors: ["#ffe8d6", "#fff3b0", "#e07a5f", "#9e2a2b"] },
  { title: "Winter night", year: 2023, colors: ["#1d3557", "#f1faee", "#457b9d", "#0b132b"] },
  { title: "Lavender field", year: 2023, colors: ["#e0c3fc", "#ffd6a5", "#9d4edd", "#3c096c"] },
  { title: "Quiet lake", year: 2022, colors: ["#caf0f8", "#ffb703", "#0096c7", "#03045e"] },
  { title: "Golden coast", year: 2021, colors: ["#ffcb69", "#fff1d0", "#dd6e42", "#4f6d7a"] },
  { title: "Green valley", year: 2020, colors: ["#d9ed92", "#fefae0", "#76c893", "#184e77"] },
];

/** A drawn landscape: the sky, the sun and two rows of hills. */
function getPicture([sky, sun, back, front]: string[]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><path fill="${sky}" d="M0 0h400v300H0z"/><circle cx="215" cy="105" r="38" fill="${sun}"/><path fill="${back}" d="M0 210 90 120l70 65 65-50 95 80 80-60v145H0z"/><path fill="${front}" d="M0 250q100-70 200-20t200-25v95H0z"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const carouselLayouts = [
  { layout: "multi-browse", title: "Multi-browse carousel" },
  { layout: "hero", title: "Hero carousel" },
  { layout: "center-aligned-hero", title: "Center-aligned hero carousel" },
] as const;

function CarouselDemos() {
  const [opened, setOpened] = React.useState("");

  return (
    <>
      {carouselLayouts.map(({ layout, title }) => (
        <Demo key={layout} title={title} className="w-[640px] max-w-full">
          <Carousel layout={layout} aria-label={`Landscapes, ${title}`}>
            <CarouselContent className="h-56">
              {landscapes.map(({ title, year, colors }) => (
                <CarouselItem key={title}>
                  <CarouselItemContent
                    render={<button type="button" aria-label={`${title} ${year}`} />}
                    onClick={() => setOpened(title)}
                  >
                    <img src={getPicture(colors)} alt="" />
                    <span className="absolute inset-x-0 bottom-0 flex flex-col bg-linear-to-t from-black/70 px-4 pt-8 pb-4 text-white @max-[5rem]:hidden">
                      <span className="truncate type-title-medium @max-[9rem]:hidden">{title}</span>{" "}
                      <span className="type-body-small">{year}</span>
                    </span>
                  </CarouselItemContent>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center gap-2 px-4 pt-1">
              <CarouselPrevious />
              <CarouselNext />
              {layout === "multi-browse" && (
                <Button variant="ghost" className="ms-auto" render={<a href="#containment" />}>
                  Show all
                </Button>
              )}
            </div>
          </Carousel>
        </Demo>
      ))}
      <p role="status" className="sr-only">
        {opened && `Opened ${opened}`}
      </p>

      <Demo title="Uncontained carousel" className="w-[640px] max-w-full">
        <Carousel itemSize={200} aria-label="Landscapes with text">
          <CarouselContent>
            {landscapes.map(({ title, year, colors }) => (
              <CarouselItem key={title}>
                <CarouselItemContent
                  className="h-40"
                  render={<a href="#containment" aria-label={title} />}
                >
                  <img src={getPicture(colors)} alt="" />
                </CarouselItemContent>
                <p className="px-2 pt-2 type-title-small">{title}</p>
                <p className="px-2 type-body-small text-muted-foreground">Drawn in {year}</p>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </Demo>

      <Demo title="Uncontained multi-aspect ratio carousel" className="w-[640px] max-w-full">
        <Carousel aria-label="Landscapes of different widths">
          <CarouselContent className="h-48">
            {landscapes.map(({ title, colors }, index) => (
              <CarouselItem
                key={title}
                className={cn(
                  "basis-auto",
                  ["aspect-video", "aspect-9/16", "aspect-square", "aspect-3/4"][index % 4],
                )}
              >
                <CarouselItemContent render={<a href="#containment" aria-label={title} />}>
                  <img src={getPicture(colors)} alt="" />
                </CarouselItemContent>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </Demo>

      <Demo title="Full-screen carousel" framed className="h-[600px] w-[340px] max-w-full">
        <Carousel layout="full-screen" className="h-full" aria-label="Landscape feed">
          <CarouselContent>
            {landscapes.map(({ title, year, colors }) => (
              <CarouselItem key={title}>
                <CarouselItemContent render={<a href="#containment" />}>
                  <img src={getPicture(colors)} alt="" />
                  <span className="absolute inset-x-0 bottom-0 flex flex-col bg-linear-to-t from-black/70 px-4 pt-12 pb-6 text-white">
                    <span className="type-headline-small">{title}</span>{" "}
                    <span className="type-body-medium">Drawn in {year}</span>
                  </span>
                </CarouselItemContent>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </Demo>
    </>
  );
}

const eventFields = { location: "Location", guests: "Guests", notes: "Notes" };

function NewEventDialog() {
  const formId = React.useId();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isDiscarding, setIsDiscarding] = React.useState(false);
  const [isChanged, setIsChanged] = React.useState(false);
  const [error, setError] = React.useState("");

  function changeOpen(open: boolean) {
    if (!open && isChanged) {
      setIsDiscarding(true);
      return;
    }
    setError("");
    setIsOpen(open);
  }

  function close() {
    setIsDiscarding(false);
    setIsChanged(false);
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={changeOpen}>
      <DialogTrigger render={<Button variant="secondary" />}>Show full-screen dialog</DialogTrigger>
      <DialogContent variant="fullscreen">
        <DialogHeader divider>
          <DialogTitle>New event</DialogTitle>
          <DialogHeaderAction type="submit" form={formId}>
            Save
          </DialogHeaderAction>
        </DialogHeader>
        <DialogDescription>
          It fills small windows, like those of phones. In larger ones it is a basic dialog.
        </DialogDescription>
        <form
          id={formId}
          noValidate
          className="flex flex-col gap-2"
          onChange={() => setIsChanged(true)}
          onSubmit={(event) => {
            event.preventDefault();
            const name = new FormData(event.currentTarget).get("name");
            if (name) {
              close();
              return;
            }
            setError("Enter a name");
            event.currentTarget.querySelector("input")?.focus();
          }}
        >
          <TextField
            label="Event name"
            name="name"
            required
            error={error}
            onChange={() => setError("")}
          />
          {Object.entries(eventFields).map(([name, label]) => (
            <TextField key={name} label={label} name={name} />
          ))}
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <Button variant="ghost" type="submit" form={formId}>
            Save
          </Button>
        </DialogFooter>
        <AlertDialog open={isDiscarding} onOpenChange={setIsDiscarding}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Discard this event?</AlertDialogTitle>
              <AlertDialogDescription>Your changes have not been saved.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep editing</AlertDialogCancel>
              <AlertDialogAction onClick={close}>Discard</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DialogContent>
    </Dialog>
  );
}

function AlertDialogDemo() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger render={<Button variant="secondary" />}>
          Delete photos
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete 3 photos?</AlertDialogTitle>
            <AlertDialogDescription>
              They will also disappear from your other devices. You cannot undo this.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => setIsOpen(false)}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="secondary" />}>
          With an icon
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <Icon>restart_alt</Icon>
            </AlertDialogMedia>
            <AlertDialogTitle>Settings were reset</AlertDialogTitle>
            <AlertDialogDescription>
              An update changed your settings. You can set them again at any time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Got it</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function Containment() {
  return (
    <Section id="containment" title="Containment">
      <Demo title="Cards" className="flex flex-wrap gap-6">
        {(["outlined", "elevated", "filled"] as const).map((variant) => (
          <Card key={variant} variant={variant} className="w-56">
            <CardHeader>
              <CardTitle className="capitalize">{variant}</CardTitle>
              <CardDescription>Card variant</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">Content and actions about one subject.</CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm">
                Open
              </Button>
            </CardFooter>
          </Card>
        ))}
      </Demo>
      <Demo title="Clickable cards" className="flex flex-wrap gap-6">
        {(["outlined", "elevated", "filled"] as const).map((variant) => (
          <CardButton
            key={variant}
            variant={variant}
            className="w-56"
            render={<a href="#containment" />}
          >
            <CardHeader>
              <CardTitle className="capitalize">{variant}</CardTitle>
              <CardDescription>The whole card is a link.</CardDescription>
            </CardHeader>
          </CardButton>
        ))}
        <CardButton variant="outlined" className="w-56" dragged>
          <CardHeader>
            <CardTitle>Dragged</CardTitle>
            <CardDescription>Lifted above the others.</CardDescription>
          </CardHeader>
        </CardButton>
        <CardButton variant="filled" className="w-56" disabled>
          <CardHeader>
            <CardTitle>Disabled</CardTitle>
            <CardDescription>Not available now.</CardDescription>
          </CardHeader>
        </CardButton>
      </Demo>

      <ShapeDemo />

      <CarouselDemos />

      <Demo title="Divider" framed className="flex w-[280px] flex-col gap-6 p-10">
        <Separator />
        <div className="flex items-center gap-2">
          <Separator className="shrink" />
          Center
          <Separator className="shrink" />
        </div>
        <div className="flex items-center gap-4">
          <Icon>format_align_left</Icon>
          <Icon>format_align_center</Icon>
          <Separator orientation="vertical" />
          <Icon>format_bold</Icon>
          <Icon>format_italic</Icon>
        </div>
      </Demo>

      <Demo title="Lists" framed className="w-[360px] max-w-full">
        <List>
          {["media2.png", "media.png"].map((image) => (
            <ListItem key={image}>
              <ListItemMedia>
                <img
                  src={`${images}/${image}`}
                  alt=""
                  className="size-14 rounded-(--corner-small)"
                />
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>List item</ListItemTitle>
                <ListItemDescription>Supporting line text</ListItemDescription>
              </ListItemContent>
              <ListItemTrailing>100+</ListItemTrailing>
            </ListItem>
          ))}
          <ListItem>
            <ListItemButton aria-current>
              <ListItemMedia>
                <Icon filled>folder</Icon>
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>Current item</ListItemTitle>
              </ListItemContent>
              <ListItemTrailing>
                <Icon>chevron_right</Icon>
              </ListItemTrailing>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemMedia>
                <Avatar>
                  <AvatarImage src={`${images}/avatar.png`} alt="" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>Item with two actions</ListItemTitle>
              </ListItemContent>
            </ListItemButton>
            <ListItemTrailing>
              <IconButton aria-label="Add a bookmark">
                <Icon>bookmark</Icon>
              </IconButton>
            </ListItemTrailing>
          </ListItem>
        </List>
      </Demo>

      <Demo
        title="Segmented list"
        framed
        className="w-[360px] max-w-full bg-surface-container-high p-4"
      >
        <List variant="segmented">
          {["Photos", "Videos", "Documents", "Music"].map((name) => (
            <ListItem key={name}>
              <ListItemButton render={<label />}>
                <ListItemMedia>
                  <Checkbox defaultChecked={name === "Videos"} />
                </ListItemMedia>
                <ListItemContent>
                  <ListItemTitle>{name}</ListItemTitle>
                </ListItemContent>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Demo>

      <SwipeDemo />

      <div className="flex max-w-full flex-col gap-8">
        <Demo title="Accordion" className="w-[360px] max-w-full">
          <Accordion defaultValue={["shipping"]}>
            <AccordionItem value="shipping">
              <AccordionTrigger>When will my order ship?</AccordionTrigger>
              <AccordionContent>Orders ship within two working days.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger>Can I return it?</AccordionTrigger>
              <AccordionContent>Yes, for 30 days after delivery.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Demo>

        <Demo title="Collapsible" className="w-[360px] max-w-full">
          <OrderDetails />
        </Demo>

        <Demo title="Resizable panels" className="flex w-[720px] max-w-full flex-wrap gap-6">
          <div className="h-60 min-w-72 flex-1">
            <ResizablePanelGroup>
              <ResizablePanel
                defaultSize="40%"
                minSize="25%"
                className="rounded-(--corner-large) bg-surface-container p-4"
              >
                Messages
              </ResizablePanel>
              <ResizableHandle withHandle aria-label="Width of the messages" />
              <ResizablePanel
                minSize="25%"
                className="rounded-(--corner-large) bg-surface-container p-4"
              >
                Lunch on Friday?
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
          <div className="h-60 min-w-72 flex-1 overflow-hidden rounded-(--corner-large) border border-border">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="60%" minSize="20%" className="p-4">
                Text
              </ResizablePanel>
              <ResizableHandle aria-label="Height of the text" />
              <ResizablePanel minSize="20%" className="p-4">
                Preview
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </Demo>

        <Demo title="Scroll area" className="flex w-[720px] max-w-full flex-wrap gap-6">
          <ScrollArea
            aria-label="Albums"
            className="h-60 min-w-72 flex-1 rounded-(--corner-large) border border-border"
          >
            <ul className="p-4">
              {Array.from({ length: 20 }, (_, index) => (
                <li key={index} className="border-b border-border py-3 last:border-0">
                  Album {index + 1}
                </li>
              ))}
            </ul>
          </ScrollArea>
          <ScrollArea aria-label="Shapes" className="h-fit min-w-72 flex-1">
            <div className="flex w-max gap-4 pb-5">
              {shapeNames.slice(0, 12).map((name) => (
                <Shape key={name} shape={name} className="size-28" />
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </Demo>

        <Demo title="Sheets" className="flex flex-wrap gap-4">
          <Sheet>
            <SheetTrigger render={<Button variant="secondary" />}>Show side sheet</SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Side sheet</SheetTitle>
                <SheetDescription>Supplementary content next to the page.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="secondary" />}>
              Show modal bottom sheet
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Share album</DrawerTitle>
                <DrawerDescription>
                  Drag the sheet down, or select its handle or the scrim, to close it.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button />}>Copy link</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <Drawer modal={false} disablePointerDismissal showSwipeHandle>
            <DrawerTrigger render={<Button variant="secondary" />}>
              Show standard bottom sheet
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Now playing</DrawerTitle>
                <DrawerDescription>The page behind this sheet stays usable.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
        </Demo>

        <Demo title="Standard side sheet" framed className="flex h-[480px] w-[720px] max-w-full">
          <PhotoFilters />
        </Demo>
        <Demo title="Detached side sheet" framed className="flex h-[480px] w-[720px] max-w-full">
          <PhotoFilters detached />
        </Demo>

        <Demo title="Dialog" className="flex flex-wrap gap-4">
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>Show dialog</DialogTrigger>
            <DialogContent showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>Discard draft?</DialogTitle>
                <DialogDescription>Your changes have not been saved.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                <DialogClose render={<Button variant="ghost" />}>Discard</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <NewEventDialog />
        </Demo>

        <Demo title="Alert dialog" className="flex flex-wrap gap-4">
          <AlertDialogDemo />
        </Demo>

        <Demo title="Popover" className="flex flex-wrap gap-4">
          <PhotoSizePopover />
        </Demo>
      </div>

      <Demo title="Table" framed className="w-[480px] max-w-full">
        <Table aria-label="Invoices">
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["INV-001", "Paid", "$250.00"],
              ["INV-002", "Pending", "$150.00"],
              ["INV-003", "Unpaid", "$350.00"],
            ].map(([invoice, status, amount]) => (
              <TableRow key={invoice}>
                <TableCell>{invoice}</TableCell>
                <TableCell>{status}</TableCell>
                <TableCell className="text-end tabular-nums">{amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Demo>

      <CodeDemos />
    </Section>
  );
}

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Mango", "Orange"];

const foods = [
  { value: "Recent", icon: "history", items: ["Apple pie", "Maple syrup"] },
  { value: "Fruit", icon: "nutrition", items: fruits },
];

function AppBarActions() {
  return (
    <TopAppBarActions>
      <IconButton aria-label="Search">
        <Icon>search</Icon>
      </IconButton>
      <IconButton aria-label="Calendar">
        <Icon>calendar_month</Icon>
      </IconButton>
    </TopAppBarActions>
  );
}

/** The bar fills when the list below it is scrolled. */
function ScrollingSearchAppBar() {
  const listRef = React.useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(listRef);

  return (
    <>
      <TopAppBar variant="search" align="center" scrolled={scrolled}>
        <IconButton aria-label="Menu">
          <Icon>menu</Icon>
        </IconButton>
        <TopAppBarSearch>
          <SearchAutocomplete items={fruits}>
            <SearchAutocompleteBar aria-label="Fruit list">
              <SearchAutocompleteInput aria-label="Search fruit list" placeholder="Search fruit" />
            </SearchAutocompleteBar>
            <SearchResults emptyMessage="No fruit found">
              {(fruit: string) => (
                <SearchResult key={fruit} value={fruit}>
                  {fruit}
                </SearchResult>
              )}
            </SearchResults>
          </SearchAutocomplete>
        </TopAppBarSearch>
        <TopAppBarActions>
          <IconButton aria-label="Your account">
            <Avatar size="sm">
              <AvatarImage src={`${images}/avatar.png`} alt="" />
            </Avatar>
          </IconButton>
        </TopAppBarActions>
      </TopAppBar>
      <div ref={listRef} className="h-60 overflow-y-auto">
        <List>
          {fruits.map((fruit) => (
            <ListItem key={fruit}>
              <ListItemButton>
                <ListItemContent>
                  <ListItemTitle>{fruit}</ListItemTitle>
                </ListItemContent>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </div>
    </>
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(1);
  const goTo = (next: number) => (event: React.MouseEvent) => {
    // Real links lead to an address such as "?page=2".
    event.preventDefault();
    setPage(next);
  };
  const linkTo = (next: number) =>
    next < 1 || next > 10
      ? { "aria-disabled": true }
      : { href: `?page=${next}`, onClick: goTo(next) };
  // The first and last page, and the ones around this one.
  const numbers = Array.from({ length: 10 }, (_, index) => index + 1).filter(
    (number) => number === 1 || number === 10 || Math.abs(number - page) <= 1,
  );

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious {...linkTo(page - 1)} />
        </PaginationItem>
        {numbers.map((number, index) => (
          <React.Fragment key={number}>
            {number - (numbers[index - 1] ?? 0) > 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink isActive={number === page} {...linkTo(number)}>
                {number}
              </PaginationLink>
            </PaginationItem>
          </React.Fragment>
        ))}
        <PaginationItem>
          <PaginationNext {...linkTo(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function CommandItems({ onSelect }: { onSelect?: () => void }) {
  return (
    <>
      <CommandInput placeholder="Type a command or search" />
      <CommandList>
        <CommandEmpty>No commands found</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem onSelect={onSelect}>
            <Icon>edit</Icon>
            Compose
            <CommandShortcut>C</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={onSelect}>
            <Icon>calendar_today</Icon>
            Open calendar
          </CommandItem>
          <CommandItem disabled>
            <Icon>undo</Icon>
            Undo send
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={onSelect}>
            <Icon>person</Icon>
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={onSelect} data-checked>
            <Icon>notifications</Icon>
            Notifications
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  );
}

function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open in a dialog
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Commands"
        description="Find a command and run it"
      >
        <Command label="Commands">
          <CommandItems onSelect={() => setOpen(false)} />
        </Command>
      </CommandDialog>
    </>
  );
}

function Navigation() {
  return (
    <Section id="navigation" title="Navigation">
      <Demo title="Docked toolbars" className="flex w-[412px] max-w-full flex-col gap-6">
        {(["standard", "vibrant"] as const).map((color) => (
          <Toolbar key={color} color={color} aria-label={`Email, ${color}`}>
            <ToolbarButton render={<IconButton aria-label="Archive" />}>
              <Icon>archive</Icon>
            </ToolbarButton>
            <ToolbarButton render={<IconButton aria-label="Delete" />}>
              <Icon>delete</Icon>
            </ToolbarButton>
            <ToolbarButton
              render={<IconButton variant="default" shape="square" aria-label="Compose" />}
            >
              <Icon>edit</Icon>
            </ToolbarButton>
            <ToolbarButton render={<IconButton aria-label="Snooze" />}>
              <Icon>snooze</Icon>
            </ToolbarButton>
            <DropdownMenu>
              <ToolbarButton
                render={<DropdownMenuTrigger render={<IconButton aria-label="More" />} />}
              >
                <Icon>more_vert</Icon>
              </ToolbarButton>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Mark as unread</DropdownMenuItem>
                <DropdownMenuItem>Print</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Toolbar>
        ))}
      </Demo>

      <Demo title="Floating toolbars" className="flex flex-wrap items-center gap-6">
        <Toolbar variant="floating" aria-label="Text style">
          <ToggleGroup aria-label="Text style" size="icon" multiple defaultValue={["bold"]}>
            <ToolbarButton render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
              <Icon>format_bold</Icon>
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="italic" aria-label="Italic" />}>
              <Icon>format_italic</Icon>
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="underline" aria-label="Underline" />}>
              <Icon>format_underlined</Icon>
            </ToolbarButton>
          </ToggleGroup>
          <ToolbarSeparator />
          <ToolbarButton render={<IconButton aria-label="Add link" />}>
            <Icon>link</Icon>
          </ToolbarButton>
        </Toolbar>
        <div className="flex items-center gap-2">
          <Toolbar variant="floating" color="vibrant" aria-label="Call">
            <ToolbarButton render={<Toggle size="icon" aria-label="Mute" />}>
              <Icon>mic_off</Icon>
            </ToolbarButton>
            <ToolbarButton render={<Toggle size="icon" defaultPressed aria-label="Raise hand" />}>
              <Icon>back_hand</Icon>
            </ToolbarButton>
            <ToolbarButton render={<IconButton aria-label="More" />}>
              <Icon>more_vert</Icon>
            </ToolbarButton>
          </Toolbar>
          <Fab variant="tertiary-container" aria-label="End call">
            <Icon>call_end</Icon>
          </Fab>
        </div>
        <Toolbar variant="floating" orientation="vertical" aria-label="Drawing">
          <ToolbarButton render={<IconButton aria-label="Draw" />}>
            <Icon>draw</Icon>
          </ToolbarButton>
          <ToolbarButton render={<IconButton aria-label="Erase" />}>
            <Icon>ink_eraser</Icon>
          </ToolbarButton>
          <ToolbarButton render={<IconButton aria-label="Undo" />}>
            <Icon>undo</Icon>
          </ToolbarButton>
        </Toolbar>
      </Demo>

      <OverflowDemo />

      <Demo title="Navigation bar" className="flex w-[640px] max-w-full flex-col gap-6">
        {["w-[412px] max-w-full", "w-full"].map((width) => (
          <NavigationBar
            key={width}
            aria-label={width === "w-full" ? "Mail, wide" : "Mail"}
            className={width}
          >
            <NavigationItem
              href="#navigation"
              active
              icon={<Icon>mail</Icon>}
              badge={<NotificationBadge label="12 unread emails">12</NotificationBadge>}
            >
              Mail
            </NavigationItem>
            <NavigationItem href="#navigation" icon={<Icon>chat_bubble</Icon>}>
              Chat
            </NavigationItem>
            <NavigationItem href="#navigation" icon={<Icon>groups</Icon>}>
              Rooms
            </NavigationItem>
            <NavigationItem href="#navigation" icon={<Icon>star</Icon>}>
              For you
            </NavigationItem>
          </NavigationBar>
        ))}
      </Demo>

      <Demo title="Navigation rail" framed className="flex h-[600px] w-[340px] max-w-full">
        <NavigationRailProvider>
          <NavigationRail aria-label="Navigation rail">
            <NavigationRailHeader>
              <NavigationRailTrigger aria-label="Menu" />
              <Fab size="extended">
                <Icon>edit</Icon> Compose
              </Fab>
            </NavigationRailHeader>
            <NavigationItem href="#navigation" active icon={<Icon>inbox</Icon>}>
              Inbox
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>chat_bubble</Icon>}
              badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
            >
              Chat
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>groups</Icon>}
              badge={<NotificationBadge label="New activity" />}
            >
              Rooms
            </NavigationItem>
            <NavigationRailSection label="Labels">
              <NavigationItem href="#navigation" icon={<Icon>work</Icon>}>
                Work
              </NavigationItem>
              <NavigationItem href="#navigation" icon={<Icon>diversity_2</Icon>}>
                Family
              </NavigationItem>
            </NavigationRailSection>
          </NavigationRail>
        </NavigationRailProvider>
      </Demo>

      <Demo title="Modal navigation rail" framed className="flex h-[600px] w-[340px] max-w-full">
        <NavigationRailProvider>
          <NavigationRail modal aria-label="Modal navigation rail">
            <NavigationRailHeader>
              <NavigationRailTrigger aria-label="Menu" />
              <Fab size="extended">
                <Icon>edit</Icon> Compose
              </Fab>
            </NavigationRailHeader>
            <NavigationItem href="#navigation" active icon={<Icon>inbox</Icon>}>
              Inbox
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>chat_bubble</Icon>}
              badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
            >
              Chat
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>groups</Icon>}
              badge={<NotificationBadge label="New activity" />}
            >
              Rooms
            </NavigationItem>
            <NavigationRailSection label="Labels">
              <NavigationItem href="#navigation" icon={<Icon>work</Icon>}>
                Work
              </NavigationItem>
              <NavigationItem href="#navigation" icon={<Icon>diversity_2</Icon>}>
                Family
              </NavigationItem>
            </NavigationRailSection>
          </NavigationRail>
        </NavigationRailProvider>
        <NavigationRailProvider>
          <NavigationRailTrigger aria-label="Menu of a hidden rail" className="m-4" />
          <NavigationRail modal hideWhenCollapsed aria-label="Hidden navigation rail">
            <NavigationRailHeader>
              <NavigationRailTrigger aria-label="Menu" />
            </NavigationRailHeader>
            <NavigationItem href="#navigation" active icon={<Icon>inbox</Icon>}>
              Inbox
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>chat_bubble</Icon>}
              badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
            >
              Chat
            </NavigationItem>
            <NavigationItem
              href="#navigation"
              icon={<Icon>groups</Icon>}
              badge={<NotificationBadge label="New activity" />}
            >
              Rooms
            </NavigationItem>
          </NavigationRail>
        </NavigationRailProvider>
      </Demo>

      <Demo title="Search" className="flex w-[360px] max-w-full flex-col gap-4">
        <SearchBar aria-label="Mail">
          <IconButton aria-label="Menu">
            <Icon>menu</Icon>
          </IconButton>
          <SearchInput aria-label="Search mail" placeholder="Search mail" />
          <Avatar className="mx-[5px] size-7.5">
            <AvatarImage src={`${images}/avatar.png`} alt="Your account" />
          </Avatar>
        </SearchBar>
        <SearchAutocomplete items={foods}>
          <SearchAutocompleteBar aria-label="Food">
            <Icon>search</Icon>
            <SearchAutocompleteInput
              aria-label="Search food"
              placeholder="With suggestions: try “ap”"
            />
          </SearchAutocompleteBar>
          <SearchResults emptyMessage="No food found">
            {(group: (typeof foods)[number]) => (
              <SearchResultGroup key={group.value} items={group.items}>
                <SearchResultLabel>{group.value}</SearchResultLabel>
                <SearchResultCollection>
                  {(food: string) => (
                    <SearchResult key={food} value={food}>
                      <Icon>{group.icon}</Icon>
                      {food}
                    </SearchResult>
                  )}
                </SearchResultCollection>
              </SearchResultGroup>
            )}
          </SearchResults>
        </SearchAutocomplete>
      </Demo>

      <Demo title="Command" className="flex w-[360px] max-w-full flex-col items-start gap-4">
        <Command label="Commands" className="h-auto border border-border">
          <CommandItems />
        </Command>
        <CommandDialogDemo />
      </Demo>

      <Demo
        title="App bars"
        framed
        className="flex w-[412px] max-w-full flex-col divide-y divide-border"
      >
        <TopAppBar>
          <IconButton aria-label="Menu">
            <Icon>menu</Icon>
          </IconButton>
          <TopAppBarHeading>
            <TopAppBarTitle render={<div />}>Small</TopAppBarTitle>
            <TopAppBarSubtitle>With a subtitle</TopAppBarSubtitle>
          </TopAppBarHeading>
          <AppBarActions />
        </TopAppBar>
        <TopAppBar align="center">
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarTitle render={<div />}>Centered</TopAppBarTitle>
          <AppBarActions />
        </TopAppBar>
        <TopAppBar variant="medium-flexible">
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarTitle render={<div />}>Medium flexible, with a title that wraps</TopAppBarTitle>
          <AppBarActions />
        </TopAppBar>
        <TopAppBar variant="large-flexible">
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarHeading>
            <TopAppBarTitle render={<div />}>Large flexible</TopAppBarTitle>
            <TopAppBarSubtitle>With a subtitle</TopAppBarSubtitle>
          </TopAppBarHeading>
          <AppBarActions />
        </TopAppBar>
      </Demo>

      <Demo title="Search app bar" framed className="w-[412px] max-w-full">
        <ScrollingSearchAppBar />
      </Demo>

      <Demo title="Tabs" className="flex w-[360px] max-w-full flex-col gap-4">
        <Tabs defaultValue="music">
          <TabsList aria-label="Media">
            <TabsTrigger value="music">
              <Icon>music_note</Icon>
              Music
            </TabsTrigger>
            <TabsTrigger value="photos">
              <Icon>image</Icon>
              Photos
            </TabsTrigger>
            <TabsTrigger value="video">
              <Icon>videocam</Icon>
              Video
            </TabsTrigger>
          </TabsList>
          <TabsContent value="music">Music content</TabsContent>
          <TabsContent value="photos">Photos content</TabsContent>
          <TabsContent value="video">Video content</TabsContent>
        </Tabs>
        <Tabs defaultValue="overview">
          <TabsList variant="line" aria-label="Product">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="specs">Specs</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview content</TabsContent>
          <TabsContent value="specs">Specs content</TabsContent>
        </Tabs>
      </Demo>

      <NavigationMenuDemo />

      <Demo title="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#navigation">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<IconButton size="sm" aria-label="Show 2 more pages" />}
                >
                  <BreadcrumbEllipsis />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem render={<a href="#navigation">Trips</a>} />
                  <DropdownMenuItem render={<a href="#navigation">Asia</a>} />
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#navigation">Japan</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Kyoto</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Demo>
      <Demo title="Pagination">
        <PaginationDemo />
      </Demo>
      <Demo title="Menus" className="flex flex-wrap gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button />}>
            Show menu
            <Icon>expand_more</Icon>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuItem>
                <Icon>person</Icon>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon>settings</Icon>
                Settings
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem defaultChecked>Notifications</DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Email</DropdownMenuItem>
                <DropdownMenuItem>Copy link</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {(["standard", "vibrant"] as const).map((color) => (
          <DropdownMenu key={color}>
            <DropdownMenuTrigger render={<Button variant="secondary" />}>
              {color === "vibrant" ? "Vibrant groups" : "Groups"}
              <Icon>expand_more</Icon>
            </DropdownMenuTrigger>
            <DropdownMenuContent grouped color={color}>
              <DropdownMenuRadioGroup defaultValue="date">
                <DropdownMenuRadioItem value="name">Sort by name</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="date">Sort by date</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="size">Sort by size</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuGroup>
                <DropdownMenuLabel>Folder</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Icon>edit</Icon>
                  Rename
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <Icon>drive_file_move</Icon>
                    Move to
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Archive</DropdownMenuItem>
                    <DropdownMenuItem>Shared</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </Demo>
      <Demo title="Context menu">
        <ContextMenu>
          <ContextMenuTrigger className="flex h-36 w-80 max-w-full items-center justify-center rounded-(--corner-large) border border-dashed border-border type-body-medium text-muted-foreground">
            Right-click or hold here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              <Icon>content_cut</Icon>
              Cut
              <ContextMenuShortcut>⌘X</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <Icon>content_copy</Icon>
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              <Icon>content_paste</Icon>
              Paste
              <ContextMenuShortcut>⌘V</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuCheckboxItem defaultChecked>Show grid</ContextMenuCheckboxItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Email</ContextMenuItem>
                <ContextMenuItem>Copy link</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuContent>
        </ContextMenu>
      </Demo>
      <Demo title="Menubar" className="w-[360px] max-w-full">
        <Menubar aria-label="Document">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New
                <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarSub>
                <MenubarSubTrigger>Open recent</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>Budget</MenubarItem>
                  <MenubarItem>Travel plan</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem>
                Print
                <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem disabled>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem defaultChecked>Ruler</MenubarCheckboxItem>
              <MenubarCheckboxItem>Outline</MenubarCheckboxItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Demo>
    </Section>
  );
}

function ControlLabel(props: React.ComponentProps<"label">) {
  return <label className="flex min-h-12 cursor-pointer items-center gap-3 px-1" {...props} />;
}

const shutterSpeeds = ["1/30", "1/60", "1/125", "1/250", "1/500"];

function TimeDialog({
  label,
  ...props
}: { label: string } & Omit<React.ComponentProps<typeof TimePickerDialogContent>, "title">) {
  const [time, setTime] = React.useState("07:00");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {time}
      </DialogTrigger>
      <TimePickerDialogContent
        title="Select a time"
        value={time}
        onValueChange={setTime}
        {...props}
      />
    </Dialog>
  );
}

function DateDialog({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof DatePickerDialogContent>) {
  const [date, setDate] = React.useState("2025-08-17");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {date || "no date"}
      </DialogTrigger>
      <DatePickerDialogContent value={date} onValueChange={setDate} {...props} />
    </Dialog>
  );
}

function RangeDialog({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof DateRangePickerDialogContent>) {
  const [range, setRange] = React.useState({ start: "2025-08-17", end: "2025-08-23" });

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {range.start} to {range.end}
      </DialogTrigger>
      <DateRangePickerDialogContent
        title="Depart - Return dates"
        value={range}
        onValueChange={setRange}
        {...props}
      />
    </Dialog>
  );
}

const compactWindow = "(max-width: 599.98px)";

function subscribeToWindowSize(onChange: () => void) {
  const query = window.matchMedia(compactWindow);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const photoKinds = ["Portraits", "Landscapes", "Screenshots", "Videos"];

/** Standard side sheet that becomes modal in compact windows. */
const maxMessageLength = 120;

function InputGroupDemo() {
  const [message, setMessage] = React.useState("");
  const [isPasswordShown, setIsPasswordShown] = React.useState(false);

  return (
    <>
      <Field>
        <FieldLabel htmlFor="group-website">Website</FieldLabel>
        <InputGroup dir="ltr">
          <InputGroupAddon>
            <InputGroupText id="group-website-prefix">https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            id="group-website"
            aria-describedby="group-website-prefix"
            placeholder="example.com"
          />
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-price">Price</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            id="group-price"
            inputMode="decimal"
            defaultValue="0"
            aria-invalid
            aria-describedby="group-price-currency group-price-error"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText id="group-price-currency">USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldError id="group-price-error">Enter a price above zero</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-password">Password</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <Icon>lock</Icon>
          </InputGroupAddon>
          <InputGroupInput
            id="group-password"
            type={isPasswordShown ? "text" : "password"}
            autoComplete="off"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon"
              aria-label="Show password"
              aria-pressed={isPasswordShown}
              onClick={() => setIsPasswordShown(!isPasswordShown)}
            >
              <Icon>{isPasswordShown ? "visibility_off" : "visibility"}</Icon>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-message">Message</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="group-message"
            aria-describedby="group-message-count"
            placeholder="Say hello"
            maxLength={maxMessageLength}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText id="group-message-count" className="text-xs">
              {maxMessageLength - message.length} characters left
            </InputGroupText>
            <InputGroupButton
              variant="default"
              className="ms-auto"
              disabled={!message}
              onClick={() => setMessage("")}
            >
              Send
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-disabled">Disabled</FieldLabel>
        <InputGroup>
          <InputGroupInput id="group-disabled" defaultValue="tailmater" disabled />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </>
  );
}

function OrderDetails() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="flex items-center justify-between gap-4">
        <p>
          Order 4189 <span className="text-muted-foreground">· $24</span>
        </p>
        <CollapsibleTrigger render={<Button variant="ghost" />}>
          Details
          <Icon className={cn("transition-transform motion-spatial-fast", isOpen && "rotate-180")}>
            expand_more
          </Icon>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="flex flex-col items-start gap-2 pt-2 text-sm">
        <p>Two prints, 20 × 30 cm. Delivered on August 12.</p>
        <Button variant="outline">Order again</Button>
      </CollapsibleContent>
    </Collapsible>
  );
}

function PhotoSizePopover() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [size, setSize] = React.useState({ width: "1200", height: "800" });

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger render={<Button variant="secondary" />}>
        {size.width} × {size.height}
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Photo size</PopoverTitle>
          <PopoverDescription>Width and height in pixels.</PopoverDescription>
        </PopoverHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(event.currentTarget));
            setSize(data as typeof size);
            setIsOpen(false);
          }}
        >
          <div className="flex gap-2">
            <TextField
              label="Width"
              name="width"
              inputMode="numeric"
              pattern="[1-9][0-9]*"
              required
              defaultValue={size.width}
            />
            <TextField
              label="Height"
              name="height"
              inputMode="numeric"
              pattern="[1-9][0-9]*"
              required
              defaultValue={size.height}
            />
          </div>
          <div className="flex justify-end gap-2">
            <PopoverClose render={<Button variant="ghost" />}>Cancel</PopoverClose>
            <Button variant="ghost" type="submit">
              Resize
            </Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}

function PhotoFilters({ detached = false }: { detached?: boolean }) {
  const [open, setOpen] = React.useState(true);
  const isCompact = React.useSyncExternalStore(
    subscribeToWindowSize,
    () => window.matchMedia(compactWindow).matches,
    () => false,
  );
  const [kinds, setKinds] = React.useState(["Portraits", "Landscapes"]);

  // Only the standard sheet is open from the start.
  const [wasCompact, setWasCompact] = React.useState(isCompact);
  if (wasCompact !== isCompact) {
    setWasCompact(isCompact);
    if (isCompact) setOpen(false);
  }

  return (
    <>
      <div className="flex min-w-0 grow flex-col items-start gap-4 p-6">
        <Button
          variant="secondary"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Filters
        </Button>
        <p>{kinds.length > 0 ? `Shows ${kinds.join(", ").toLowerCase()}.` : "Shows nothing."}</p>
      </div>
      <Sheet variant={isCompact ? "modal" : "standard"} open={open} onOpenChange={setOpen}>
        <SheetContent detached={detached} divider className="w-72">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>The photos change right away.</SheetDescription>
          </SheetHeader>
          <CheckboxGroup
            aria-label="Kinds of photos"
            className="gap-0 px-6"
            value={kinds}
            onValueChange={setKinds}
          >
            {photoKinds.map((kind) => (
              <ControlLabel key={kind}>
                <Checkbox value={kind} />
                {kind}
              </ControlLabel>
            ))}
          </CheckboxGroup>
          <SheetFooter>
            <SheetClose render={<Button />}>Done</SheetClose>
            <Button variant="ghost" onClick={() => setKinds(photoKinds)}>
              Show all
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}

function WeightField() {
  const [mode, setMode] = React.useState<"scroll" | "input">("scroll");
  const isInput = mode === "input";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span id="weight-label" className="font-medium">
          Weight in kg
        </span>
        <IconButton
          variant="ghost"
          aria-label={isInput ? "Scroll to the weight" : "Type the weight"}
          onClick={() => setMode(isInput ? "scroll" : "input")}
        >
          <Icon>{isInput ? "swipe_vertical" : "keyboard"}</Icon>
        </IconButton>
      </div>
      <ScrollField
        aria-labelledby="weight-label"
        min={30}
        max={150}
        defaultValue={72}
        mode={mode}
        className="w-full"
      />
    </div>
  );
}

function Selection() {
  const [people, setPeople] = React.useState(["Ada", "Grace"]);
  const [hasPlace, setHasPlace] = React.useState(true);

  return (
    <Section id="selection" title="Selection" className="gap-12">
      <Demo title="Checkbox">
        <ControlLabel>
          <Checkbox defaultChecked />
          Checked
        </ControlLabel>
        <ControlLabel>
          <Checkbox />
          Unchecked
        </ControlLabel>
        <ControlLabel>
          <Checkbox indeterminate />
          Indeterminate
        </ControlLabel>
        <ControlLabel>
          <Checkbox disabled defaultChecked />
          Disabled
        </ControlLabel>
      </Demo>

      <Demo title="Checkbox group">
        <CheckboxGroup
          aria-label="Notifications"
          className="gap-0"
          allValues={["Comments", "Likes", "New followers"]}
          defaultValue={["Comments"]}
        >
          <ControlLabel>
            <Checkbox parent />
            Notifications
          </ControlLabel>
          <div className="flex flex-col ps-8">
            {["Comments", "Likes", "New followers"].map((kind) => (
              <ControlLabel key={kind}>
                <Checkbox value={kind} />
                {kind}
              </ControlLabel>
            ))}
          </div>
        </CheckboxGroup>
      </Demo>

      <Demo title="Radio">
        <RadioGroup defaultValue="standard" aria-label="Delivery" className="gap-0">
          <ControlLabel>
            <RadioGroupItem value="standard" />
            Standard
          </ControlLabel>
          <ControlLabel>
            <RadioGroupItem value="express" />
            Express
          </ControlLabel>
          <ControlLabel>
            <RadioGroupItem value="drone" disabled />
            Disabled
          </ControlLabel>
        </RadioGroup>
      </Demo>

      <Demo title="Switch">
        <ControlLabel>
          <Switch defaultChecked />
          Wi-Fi
        </ControlLabel>
        <ControlLabel>
          <Switch showIcons={false} />
          Bluetooth
        </ControlLabel>
        <ControlLabel>
          <Switch disabled defaultChecked />
          Disabled
        </ControlLabel>
      </Demo>

      <Demo title="Chips" className="flex max-w-sm flex-col gap-4">
        <ChipGroup aria-label="Diet">
          <FilterChip defaultPressed>Vegetarian</FilterChip>
          <FilterChip>Vegan</FilterChip>
          <FilterChip icon={<Icon>local_fire_department</Icon>}>Spicy</FilterChip>
          <FilterChip disabled>Sold out</FilterChip>
        </ChipGroup>
        <ChipGroup aria-label="Trip">
          {hasPlace && (
            <InputChip
              icon={<Icon>location_on</Icon>}
              defaultPressed
              removeLabel="Remove Manila"
              onRemove={() => setHasPlace(false)}
            >
              Manila
            </InputChip>
          )}
          {people.map((person) => (
            <InputChip
              key={person}
              avatar={
                <Avatar>
                  <AvatarFallback>{person[0]}</AvatarFallback>
                </Avatar>
              }
              removeLabel={`Remove ${person}`}
              onRemove={() => setPeople(people.filter((other) => other !== person))}
            >
              {person}
            </InputChip>
          ))}
        </ChipGroup>
      </Demo>

      <Demo
        title="Assist and suggestion chips, now buttons"
        className="flex flex-wrap items-center gap-2"
      >
        <Button size="sm" shape="square" variant="outline">
          <Icon>event</Icon>
          Add to calendar
        </Button>
        <Button size="sm" shape="square" variant="elevated">
          Sounds good
        </Button>
      </Demo>

      <Demo title="Sliders" className="flex w-72 max-w-full flex-col gap-4">
        <Slider defaultValue={40}>
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </Slider>
        <Slider defaultValue={[20, 70]} aria-label={["Minimum price", "Maximum price"]} />
        <Slider defaultValue={30} disabled aria-label="Disabled" />
        <Slider defaultValue={60} orientation="vertical" aria-label="Brightness" className="h-40" />
      </Demo>

      <Demo title="Right-to-left" className="w-72 max-w-full">
        <DirectionProvider direction="rtl">
          <div dir="rtl" lang="ar">
            <Slider defaultValue={40}>
              <SliderLabel>مستوى الصوت</SliderLabel>
              <SliderValue />
            </Slider>
          </div>
        </DirectionProvider>
      </Demo>
      <Demo title="Slider sizes and inset icon" className="flex w-72 max-w-full flex-col gap-4">
        <Slider defaultValue={50} size="xs" aria-label="Extra small" />
        <Slider defaultValue={50} size="sm" aria-label="Small" />
        <Slider defaultValue={50} size="md" icon={<Icon>volume_up</Icon>} aria-label="Volume" />
        <Slider defaultValue={0} size="md" icon={<Icon>volume_off</Icon>} aria-label="Muted" />
        <Slider defaultValue={50} size="lg" icon={<Icon>brightness_6</Icon>} aria-label="Light" />
        <Slider defaultValue={50} size="xl" icon={<Icon>thermostat</Icon>} aria-label="Heating" />
        <Slider
          defaultValue={60}
          size="md"
          orientation="vertical"
          icon={<Icon>volume_up</Icon>}
          aria-label="Vertical volume"
          className="h-40"
        />
      </Demo>

      <Demo title="Stop and value indicators" className="flex w-72 max-w-full flex-col gap-4 pt-10">
        <Slider stops valueIndicator step={20} defaultValue={40} aria-label="Font size" />
        <Slider
          stops
          valueIndicator
          step={5}
          min={10}
          max={35}
          defaultValue={[15, 25]}
          format={{ style: "unit", unit: "celsius" }}
          aria-label={["Lowest temperature", "Highest temperature"]}
        />
        <Slider
          stops
          valueIndicator
          centered
          min={-3}
          max={3}
          defaultValue={1}
          size="md"
          aria-label="Exposure in stops"
        />
        <Slider stops disabled step={25} defaultValue={50} aria-label="Disabled with stops" />
        <Slider
          stops
          valueIndicator
          step={25}
          defaultValue={50}
          orientation="vertical"
          aria-label="Fan speed"
          className="ms-16 h-40"
        />
      </Demo>

      <Demo title="Centered sliders" className="flex w-72 max-w-full flex-col gap-4">
        <Slider centered min={-50} max={50} defaultValue={-20} aria-label="Balance" />
        <Slider centered min={-50} max={50} defaultValue={0} aria-label="Tint" />
        <Slider centered min={-50} max={50} defaultValue={30} size="md" aria-label="Contrast" />
        <Slider
          centered
          min={-50}
          max={50}
          defaultValue={-20}
          orientation="vertical"
          aria-label="Exposure"
          className="h-40"
        />
      </Demo>

      <Demo
        title="Scroll fields"
        className="flex w-[360px] max-w-full flex-col gap-7 rounded-3xl bg-surface-container-high p-4"
      >
        <WeightField />
        <div className="flex flex-wrap gap-x-4 gap-y-7">
          <ScrollField
            aria-label="Rounds"
            min={1}
            max={12}
            defaultValue={3}
            loop
            className="flex-1"
          />
          <ScrollField
            aria-label="Shutter speed"
            min={0}
            max={shutterSpeeds.length - 1}
            defaultValue={2}
            format={(index) => shutterSpeeds[index]}
            className="flex-1"
          />
        </div>
        <ScrollField aria-label="Disabled" defaultValue={7} max={9} disabled />
      </Demo>

      <Demo
        title="Time pickers"
        className="flex max-w-full flex-col items-start gap-7 rounded-3xl bg-surface-container-high p-4"
      >
        <TimePicker aria-label="Alarm" defaultValue="07:00" />
        <TimePicker aria-label="Departure" defaultValue="19:07" hourCycle={24} />
        <TimePicker aria-label="Disabled" defaultValue="07:00" disabled />
      </Demo>

      <Demo title="Time picker dialogs" className="flex flex-wrap gap-4">
        <TimeDialog label="Dial" />
        <TimeDialog label="24-hour dial" hourCycle={24} />
        <TimeDialog label="Horizontal dial" orientation="horizontal" />
        <TimeDialog label="Scroll" variant="scroll" />
      </Demo>

      <Demo title="Date pickers" className="flex w-72 max-w-full flex-col gap-4">
        <DatePicker label="Departure" defaultValue="2025-08-17" />
        <DatePicker
          variant="outlined"
          label="Weekday in 2025"
          min="2025-01-01"
          max="2025-12-31"
          isDateDisabled={(date) => [0, 6].includes(new Date(`${date}T00:00`).getDay())}
        />
        <DatePicker
          label="German"
          locale="de-DE"
          labels={{ formatDay: "TT", formatYear: "JJJJ" }}
        />
        <DatePicker label="Disabled" defaultValue="2025-08-17" disabled />
      </Demo>

      <Demo title="Date picker dialogs" className="flex flex-wrap gap-4">
        <DateDialog label="Date" />
        <DateDialog label="Typed" defaultMode="input" clearable />
        <RangeDialog label="Dates" />
        <RangeDialog label="Typed" defaultMode="input" />
      </Demo>

      <Demo title="Calendar" className="flex flex-wrap items-start gap-4">
        <Calendar
          mode="single"
          defaultMonth={new Date(2025, 7, 1)}
          className="rounded-(--corner-large)"
        />
      </Demo>
      <QuestionnaireDemo />
    </Section>
  );
}

const cities = [
  "Baguio",
  "Cebu City",
  "Davao City",
  "Iloilo City",
  "Makati",
  "Manila",
  "Quezon City",
];

const themes = { system: "Follow the system", light: "Light", dark: "Dark" };

function SelectDemo() {
  return (
    <>
      {(["filled", "outlined"] as const).map((variant) => (
        <Select key={variant} items={themes}>
          <SelectTrigger
            variant={variant}
            label="Theme"
            description="You can change it later"
            leading={<Icon>palette</Icon>}
          >
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(themes).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
      <Select>
        <SelectTrigger label="Time zone" error="Choose a time zone">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Asia</SelectLabel>
            <SelectItem value="Manila">Manila</SelectItem>
            <SelectItem value="Tokyo">Tokyo</SelectItem>
            <SelectItem value="Jakarta">Jakarta</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="Berlin">Berlin</SelectItem>
            <SelectItem value="Lisbon">Lisbon</SelectItem>
            <SelectItem value="Oslo" disabled>
              Oslo
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select defaultValue="Name">
        <SelectTrigger size="sm" variant="outlined" label="Sort by">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["Name", "Date", "Size"].map((value) => (
            <SelectItem key={value} value={value}>
              {value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}

function OtpDemo() {
  const [code, setCode] = React.useState("");
  const isWrong = code.length === 6 && code !== "123456";

  return (
    <Field data-invalid={isWrong}>
      <FieldLabel htmlFor="otp">Verification code</FieldLabel>
      <InputOTP
        id="otp"
        maxLength={6}
        pattern="^\d+$"
        value={code}
        onChange={setCode}
        aria-invalid={isWrong}
        aria-describedby="otp-help"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id="otp-help" role="status">
        {isWrong ? "Wrong code. Try 123456." : "Try 123456, or anything else for an error."}
      </FieldDescription>
    </Field>
  );
}

function TextInputs() {
  return (
    <Section id="text-inputs" title="Text inputs">
      {(["filled", "outlined"] as const).map((variant) => (
        <Demo
          key={variant}
          title={variant === "filled" ? "Filled" : "Outlined"}
          className="flex w-[360px] max-w-full flex-col gap-6 pt-2"
        >
          <TextField variant={variant} label="Name" description="As shown on your passport" />
          <TextField
            variant={variant}
            label="Search"
            placeholder="City or airport"
            leading={<Icon>search</Icon>}
          />
          <TextField
            variant={variant}
            label="Email"
            type="email"
            defaultValue="ada@"
            error="Enter a complete email address"
          />
          <PasswordField
            variant={variant}
            label="Password"
            autoComplete="new-password"
            description="At least 8 characters"
          />
          <NumberField
            variant={variant}
            label="Guests"
            defaultValue={2}
            min={1}
            max={8}
            description="Up to 8"
          />
          <NumberField
            variant={variant}
            label="Budget"
            min={0}
            step={50}
            locale="en-US"
            format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          />
          <TextField variant={variant} label="Comments" multiline />
          <TextField variant={variant} label="Disabled" disabled defaultValue="Read only" />
          <Combobox items={cities}>
            <ComboboxInput
              variant={variant}
              label="City"
              description="Type to filter the list"
              showClear
            />
            <ComboboxContent>
              <ComboboxEmpty>No cities found</ComboboxEmpty>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Demo>
      ))}
      <Demo title="Select" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <SelectDemo />
      </Demo>
      <Demo title="Native select" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <Field>
          <FieldLabel htmlFor="native-country">Country</FieldLabel>
          <NativeSelect id="native-country" className="w-full" defaultValue="ph">
            <NativeSelectOptGroup label="Asia">
              <NativeSelectOption value="jp">Japan</NativeSelectOption>
              <NativeSelectOption value="ph">Philippines</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Europe">
              <NativeSelectOption value="hu">Hungary</NativeSelectOption>
              <NativeSelectOption value="pt">Portugal</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </Field>
        <div className="flex gap-4">
          <NativeSelect size="sm" aria-label="Sort by">
            <NativeSelectOption>Newest</NativeSelectOption>
            <NativeSelectOption>Oldest</NativeSelectOption>
          </NativeSelect>
          <NativeSelect size="sm" aria-label="Disabled" disabled>
            <NativeSelectOption>Disabled</NativeSelectOption>
          </NativeSelect>
        </div>
      </Demo>
      <Demo title="Input OTP" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <OtpDemo />
        <Field>
          <FieldLabel htmlFor="otp-disabled">Disabled</FieldLabel>
          <InputOTP id="otp-disabled" maxLength={4} defaultValue="12" disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
      </Demo>
      <Demo title="Connected fields" className="w-[360px] max-w-full pt-2">
        <TextFieldGroup aria-label="Address">
          <TextField label="Street" autoComplete="address-line1" />
          <TextField label="City" autoComplete="address-level2" />
          <TextField label="Postal code" autoComplete="postal-code" />
        </TextFieldGroup>
      </Demo>
      <Demo title="Input group" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <InputGroupDemo />
      </Demo>
      <Demo title="Field" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <Field>
          <FieldLabel htmlFor="field-city">City</FieldLabel>
          <Input id="field-city" placeholder="Manila" aria-describedby="field-city-help" />
          <FieldDescription id="field-city-help">Where should we deliver?</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="field-notes">Notes</FieldLabel>
          <Textarea id="field-notes" placeholder="Anything the courier should know" />
        </Field>
      </Demo>
    </Section>
  );
}
