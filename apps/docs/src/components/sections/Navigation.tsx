import {
  Avatar,
  AvatarImage,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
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
  Fab,
  Icon,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemTitle,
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  TopAppBar,
  TopAppBarActions,
  TopAppBarHeading,
  TopAppBarSearch,
  TopAppBarSubtitle,
  TopAppBarTitle,
  useScrolled,
} from "@tailmater/react";
import * as React from "react";
import { Demo, Section } from "../Showcase";
import { OverflowDemo } from "../OverflowDemo";
import { NavigationMenuDemo } from "../NavigationMenuDemo";
import { images } from "./shared";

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

export function NavigationSection() {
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
