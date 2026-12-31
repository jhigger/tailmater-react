import * as React from "react";
import { Demo, Section } from "../Showcase";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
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
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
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
  cn,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogHeaderAction,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  getShapePath,
  Icon,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemTrailing,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ScrollArea,
  ScrollBar,
  Separator,
  Shape,
  shapeNames,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TextField,
} from "@tailmater/react";
import { SwipeDemo } from "../SwipeDemo";
import { CodeDemos } from "../CodeDemos";
import { images, landscapes, getPicture, ControlLabel } from "./shared";

const photoShapes = ["cookie-9", "heart", "clover-4", "arch", "soft-burst"] as const;

function ShapeDemo() {
  const [index, setIndex] = React.useState(0);

  return (
    <Demo title="Shapes" className="flex flex-wrap items-center gap-6">
      <div className="flex flex-col items-center gap-4">
        <Shape
          shape={photoShapes[index]!}
          className="size-40"
          render={<img src={`${images}/media.png`} alt="" loading="lazy" />}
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

export function ContainmentSection() {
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
                  loading="lazy"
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

const compactWindow = "(max-width: 599.98px)";

function subscribeToWindowSize(onChange: () => void) {
  const query = window.matchMedia(compactWindow);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const photoKinds = ["Portraits", "Landscapes", "Screenshots", "Videos"];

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
