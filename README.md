# tailmater-react

![Build Status](https://img.shields.io/github/actions/workflow/status/jhigger/tailmater-react/ci.yml?branch=main)
![NPM Version](https://img.shields.io/npm/v/@tailmater/react)
![License](https://img.shields.io/npm/l/@tailmater/react)

Tailmater React is a Material Design 3 component library for React 19. It is the [shadcn/ui](https://ui.shadcn.com/) Base UI component set with Material styling, plus the Material components shadcn/ui does not have. [Base UI](https://base-ui.com/) provides behavior and accessibility and [Tailwind CSS v4](https://tailwindcss.com/) the styling. You can copy the components into your project with the shadcn CLI or install them as a package. See them all in the [docs](https://jhigger.github.io/tailmater-react/).

Components that also exist in shadcn/ui keep its names, props and structure, so its [documentation](https://ui.shadcn.com/docs/components) applies here too.

## Install with the shadcn CLI

The project needs shadcn/ui, which `npx shadcn@latest init` sets up. The docs serve the registry. Add it to your project's `components.json`:

```json
{
  "registries": {
    "@tailmater": "https://jhigger.github.io/tailmater-react/r/{name}.json"
  }
}
```

Add the theme once, and answer yes when the CLI asks to overwrite the existing CSS variables. Without this step, the components keep shadcn's gray colors:

```bash
npx shadcn@latest add @tailmater/theme
```

Then add the components you need. Other components they use come along automatically:

```bash
npx shadcn@latest add @tailmater/button @tailmater/dialog
```

The CLI asks before it replaces a component with the same name. Answer yes for `button`, which `init` has already added. When you add a component from shadcn/ui later, answer no to keep the Material versions.

The theme sets the standard shadcn color variables (`--primary`, `--secondary`, `--border` and so on), so other shadcn components in your project pick up the Material colors too.

## Install as a package

The project needs [Tailwind CSS v4](https://tailwindcss.com/docs/installation).

```bash
npm install @tailmater/react
```

Import the theme in your CSS file, after Tailwind. It also sets the background and text color of the page:

```css
@import "tailwindcss";
@import "@tailmater/react/theme.css";
```

```tsx
import { Button, Icon } from "@tailmater/react";

export default function App() {
  return (
    <Button variant="secondary">
      <Icon>add</Icon>
      New note
    </Button>
  );
}
```

## Fonts

The theme uses Roboto, and `Icon` needs the Material Symbols variable font. Icons that components draw themselves, such as the check in a checkbox, do not. Add them to the `<head>` of the page, which is in `app/layout.tsx` in Next.js:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&display=block" />
```

The icon font has thousands of icons and is almost 500 KB. In production, list the ones you use in `icon_names`, which brings it down to a few KB:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&icon_names=add,delete,favorite&display=block" />
```

An icon that is not in the list shows up as cut-off text, so add new ones there too.

## Dark mode

Add the `dark` class to the `<html>` element. For only a part of the page, add `bg-background text-foreground` next to it.

## Right-to-left

Set `dir="rtl"` on the `<html>` element and wrap your app in `DirectionProvider`. The first one flips the layout. The second one makes the arrow keys, sliders and popups follow it. `useDirection` tells your own components which direction it is.

```tsx
import { DirectionProvider } from "@tailmater/react";

<DirectionProvider direction="rtl">
  <App />
</DirectionProvider>
```

## Shape, motion and type

The look is Material 3 Expressive. Besides colors, the theme has these for your own components:

| | Use | Values |
|--|-----|--------|
| Corners | `rounded-(--corner-medium)` | `extra-small` 4px, `small` 8px, `medium` 12px, `large` 16px, `large-increased` 20px, `extra-large` 28px, `extra-large-increased` 32px, `extra-extra-large` 48px |
| Movement, size and corners | `transition-transform motion-spatial-fast` | `fast` for components, `default` for part of the screen, `slow` for full screen |
| Color and opacity | `transition-colors motion-effects-fast` | The same three speeds |
| Type | `type-body-medium` | `display`, `headline`, `title`, `body` and `label`, each `large`, `medium` or `small` |
| Emphasized type | `type-body-medium type-emphasized` | A heavier weight for any type style |

Corners are not part of Tailwind's `rounded-*` scale because shadcn projects derive that one from `--radius`. To change a corner everywhere, override its variable, such as `--corner-medium`. The `motion-spatial-*` classes turn themselves off when someone prefers reduced motion.

For spacing, use Tailwind's own classes. Its scale covers every Material step.

## Components

| Source | Components |
|--------|------------|
| shadcn/ui, restyled | Accordion, Alert, Alert Dialog, Aspect Ratio, Attachment, Avatar, Badge, Breadcrumb, Bubble, Button, Button Group, Calendar, Card, Carousel, Chart, Checkbox, Code Block, Collapsible, Combobox, Command, Context Menu, Dialog, Direction, Drawer, Dropdown Menu, Empty, Field, Hover Card, Input, Input Group, Input OTP, Kbd, Label, Marker, Menubar, Message, Message Scroller, Native Select, Navigation Menu, Pagination, Popover, Progress, Questionnaire, Radio Group, Resizable, Scroll Area, Select, Separator, Sheet, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group, Tooltip, Trace |
| Material only | App Bar (the bottom one is deprecated), Checkbox Group, Chip, Circular Progress, Date Picker, FAB, FAB Menu, Icon, Icon Button, List, Meter, Navigation Bar, Navigation Drawer (deprecated), Navigation Item, Navigation Rail, Notification Badge, Number Field, Overflow, Password Field, Rich Tooltip, Scroll Field, Search, Segmented Button (deprecated), Shape, Split Button, Swipe to Dismiss, Text Field, Time Picker, Toolbar |

The chart needs Recharts, so it has [its own import](#charts). So do the [colors for code](#code), which need Shiki.

### Material names

| Material | Here |
|----------|------|
| Filled, tonal, outlined and text button | `Button` with `variant` `default`, `secondary`, `outline` and `ghost` |
| Assist and suggestion chip | `<Button size="sm" shape="square" variant="outline">`. `Chip` still works but is deprecated, following Material |
| Input chip | `InputChip` with `onRemove` and a `removeLabel`. Delete and Backspace remove a focused chip too, and the focus moves to the chip next to it. When the last chip is gone, move the focus yourself, for example to the field above it |
| Chip set | `ChipGroup` around chips, with an `aria-label`. It is one Tab stop, with arrow keys between the chips. Put other buttons in it with `<ToolbarButton render={<Button … />}>` |
| Elevated button | `<Button variant="elevated">` |
| Standard button group | `ButtonGroup`, or `ToggleGroup` when it holds a value |
| Connected button group | `<ToggleGroup spacing={0}>`, with `multiple` for several values and `required` to keep one selected. `className="w-full"` stretches the buttons |
| Scroll field | `ScrollField` with `min`, `max` and `step`. `format` writes the values another way, for example with names, and `loop` makes them go round. People can swipe it, drag it with a mouse, or use the wheel or keyboard. Next to it, put a button that sets `mode="input"`, so that people can type the value. Place it on a container such as `bg-surface-container-high`, and leave 28px between fields above each other, because on touch screens they respond to taps up to 14px outside |
| Scroll and input time picker | `TimePicker`, on a container such as `bg-surface-container-high`. Values are texts like "19:30". `hourCycle={24}` removes AM and PM, and `defaultMode="input"` starts with typing |
| Dial time picker | `TimePickerDialogContent` in a `Dialog`, in place of `DialogContent`. `onValueChange` runs on OK. It picks a layout that fits the window, and `orientation="horizontal"` prefers the dial beside the time. `variant="scroll"` shows scroll fields instead |
| Docked date picker | `DatePicker`, a text field for a date with a button that opens a calendar below it, or the modal picker in small windows. Values are texts like "2025-08-17", so they do not change with the time zone. `min`, `max` and `isDateDisabled` limit the dates, and `locale` sets the language and the order of the day, month and year. People can type dates with any separators or none |
| Modal date picker | `DatePickerDialogContent` in a `Dialog`, in place of `DialogContent`. `onValueChange` runs on OK. `title` replaces "Select date", and `clearable` adds a button that removes the date |
| Date range picker | `DateRangePickerDialogContent` in a `Dialog`, with a value like `{ start: "2025-08-17", end: "2025-08-23" }`. It fills small windows |
| Modal date input | `defaultMode="input"` on both dialogs starts with typing |
| Calendar in the page | `Calendar`, with the props of [React DayPicker](https://daypicker.dev) as in shadcn/ui |
| Docked toolbar | `Toolbar`, with `<ToolbarButton render={<IconButton aria-label="…" />}>` for each button. Place it with classes such as `fixed inset-x-0 bottom-0` |
| Floating toolbar | `<Toolbar variant="floating">`, 16px from the edge of the window, or 24px with `orientation="vertical"`. A `Fab` goes next to it, 8px away |
| App bar | `TopAppBar` with an `IconButton`, a `TopAppBarTitle` and `TopAppBarActions`. `variant` is `small`, `medium-flexible` or `large-flexible`, and `align="center"` centers the title. `TopAppBarHeading` holds a title and a `TopAppBarSubtitle` |
| Overflow menu | `Overflow` in `TopAppBarActions` or a `ButtonGroup`, and `ToolbarOverflow` in a `Toolbar`. Fill it with an `OverflowItem` for each action, whose `menuItem` takes its place in a menu when it does not fit. `maxItems` limits the visible ones, and `trigger` replaces the button of the menu. Put it directly in those components, in a parent that has a size of its own. A long title keeps its space before the actions do |
| App bar on scroll | `<TopAppBar scrolled={useScrolled()}>`. Pass `useScrolled` a ref when an element scrolls instead of the page |
| Search app bar | `<TopAppBar variant="search">`, with a `SearchBar` or `SearchAutocomplete` in a `TopAppBarSearch` |
| Center-aligned, medium and large app bar | `align="center"`, `medium-flexible` and `large-flexible`. The old variants still work but are deprecated, following Material |
| FAB | `Fab`, with `size` `md` and `lg` for the medium and large one |
| Extended FAB | `<Fab size="extended">`, `extended-md` or `extended-lg` |
| FAB menu | `FabMenu` with a `FabMenuTrigger` and, in a `FabMenuContent`, two to six `FabMenuItem`s with an icon and a label. `variant` on the `FabMenu` colors all of it. Place the trigger with classes such as `fixed end-4 bottom-4`, or `end-6 bottom-6` in large windows |
| FAB menu on desktop | Material prefers a `DropdownMenu` there, with `<DropdownMenuTrigger render={<Fab … />}>` |
| Small and surface FAB | `size="sm"` and `variant="surface"` still work but are deprecated, following Material |
| Bottom app bar | A docked toolbar. `BottomAppBar` still works but is deprecated, following Material |
| Collapsed navigation rail | `NavigationRail` with a `NavigationItem` for each page |
| Expanded navigation rail | The same rail in a `NavigationRailProvider`, with a `NavigationRailTrigger` in its `NavigationRailHeader`. `modal` opens it over the page, and `hideWhenCollapsed` hides it until a `NavigationRailTrigger` elsewhere opens it. `NavigationRailSection` adds pages that only show when expanded. An extended `Fab` shrinks to its icon with the rail |
| Links at the top of a website | `NavigationMenu`, from shadcn/ui, as Material has none. Style links in the bar with `navigationMenuTriggerStyle()`, and mark the current page with `active`. In an app, and in small windows with more than a few links, use a navigation rail or bar |
| Navigation drawer | An expanded navigation rail. `NavigationDrawer` still works but is deprecated, following Material |
| Split button | `SplitButton` with a `SplitButtonAction` and, in a `DropdownMenu`, a `SplitButtonTrigger`. It takes the `variant` and `size` of `Button` |
| Segmented button | A connected button group. `SegmentedButton` still works but is deprecated, following Material |
| Drag handle between panes | `<ResizableHandle withHandle>` between two `ResizablePanel`s in a `ResizablePanelGroup`. Without `withHandle` it is a line |
| Bottom sheet | `Drawer`, with `modal={false}` and `disablePointerDismissal` for a standard one. `showSwipeHandle` adds the drag handle |
| Modal side sheet | `Sheet`. `detached` on the `SheetContent` keeps it 16px away from the edges |
| Standard side sheet | `<Sheet variant="standard">`, with the `SheetContent` in a flex row next to the content, which gets narrower. `divider` adds a line between them, and `className` sets the width, up to 400px. Material prefers a modal one in compact windows, for which you can change `variant` with the width of the window. The parts stay the same, but the content of the sheet starts over |
| Text field with a prefix or suffix | `InputGroup` with a `FieldLabel`. It also holds several buttons, or a row of them above or below the text. For one icon or icon button, `TextField` has `leading` and `trailing`, and a floating label |
| Number field | `NumberField`, a `TextField` with buttons that lower and raise the number. It takes `min`, `max` and `step`, and `format` for currencies, percentages and units, with the options of `Intl.NumberFormat`. The arrow keys work too, in larger steps with Shift. `decrementLabel` and `incrementLabel` translate the buttons. Use a `Slider` when the exact number matters less, and a `ScrollField` for short ranges on touch screens. For numbers that are not amounts, such as a postal code, use a `TextField` |
| Password field | `PasswordField`, a `TextField` with a button that shows the password. It hides it again when the form is sent. Set `autoComplete="new-password"` where people choose a password, so that password managers suggest one. `toggleLabel` translates the name of the button, and `revealed` and `onRevealedChange` control it |
| Connected text fields | `TextFieldGroup` around up to three `TextField`s, `NumberField`s, `PasswordField`s, `ComboboxInput`s or `SelectTrigger`s |
| Standard and segmented list | `List` with `variant` `standard` and `segmented`. Place a segmented one on a container such as `bg-surface-container`, or color its items with a class such as `*:bg-surface-container` |
| Checkboxes about one subject | `CheckboxGroup`, from Base UI, with a `value` for each `Checkbox` in it. `value` or `defaultValue` of the group lists those that are on. For a checkbox that selects all, pass every value as `allValues` and add a `<Checkbox parent />`, which shows a line while only some are on. It can also go around a `List` |
| Selection list | A `ListItemButton` with `render={<label />}` around a `Checkbox`, `RadioGroupItem` or `Switch`. The whole row is selected when it is on. For the current page, use `aria-current` on the `ListItemButton` |
| List item with several actions | A `ListItemButton` for the main one, then a `ListItemTrailing` with an `IconButton` |
| Swipe to dismiss | A `SwipeToDismiss` around a `<ListItem render={<div />}>`, with a `SwipeToDismissAction` for the `start`, the `end` or both. `onSwipe` gets the side, and is where you remove the item. An action with `keepsItem`, like "Mark as read", slides the item back. `variant="destructive"` is red, and a class such as `bg-tertiary text-tertiary-foreground` gives another color |
| Basic dialog | `Dialog`, or `AlertDialog` when people have to choose before they go on. An `AlertDialogMedia` holds its icon and centers the title |
| Vertical menu | `DropdownMenu`. `<DropdownMenuContent grouped>` puts a gap between its groups, and `color="vibrant"` makes it stand out |
| Search bar | `SearchBar` with a `SearchInput`, or a `SearchAutocomplete` when it has suggestions. It is 24px narrower than its container and fills it on focus, so leave 12px around it on phones |
| Docked and full-screen search results | `SearchResults`. They open when the `SearchAutocomplete` is clicked, before anything is typed; `openOnInputClick={false}` waits for the first letter. In windows narrower than 600px the bar and the results fill the screen, with a back button that `backLabel` on the `SearchAutocompleteBar` names. In larger ones the results are docked to the bar and the page behind them is dimmed. For groups with a gap between them, pass `items` as `{ value, items }` and render each as a `SearchResultGroup` with a `SearchResultLabel` and a `SearchResultCollection` |
| Context menu | `ContextMenu`, for a right click or a long press. Not everyone finds it, so offer its actions somewhere else too |
| Text field with a dropdown menu | `Select` with a `SelectTrigger`, or `Combobox` with a `ComboboxInput` when people can type to filter the options |
| Loading indicator | `Spinner`, with `contained` over other content. It is for waits of up to about 5 seconds and replaces most uses of a `CircularProgress` without a `value`. It is 48px, or the size of the icons in a button. For another size, add a class such as `size-24`, from 24px to 240px |
| Progress indicators | `Progress` and `CircularProgress`, for waits of more than about 5 seconds. `shape="wavy"` gives them a moving wave, which flattens near the start and the end. `thickness` is 4 by default, and 8 is Material's example of a thick one. Leave out the `value` of a `CircularProgress`, or pass `null` to both, while the progress is unknown |
| Used storage, battery level | `Meter`, from Base UI, for an amount that is known and not a task under way. It looks like `Progress`, with a `MeterLabel` and `MeterValue`, but screen readers announce a measurement. `format` sets the unit. `variant="destructive"` is for an amount that needs attention, which the text should say too |
| Shape library | `Shape` with a `shape` such as `cookie-9` or `heart`, for images and decoration. See [Shapes](#shapes) |
| Snackbar | `Toaster` and `toast.add()` |
| Plain tooltip | `Tooltip` |
| Carousel | `Carousel` with `layout` `multi-browse`, `hero`, `center-aligned-hero`, `uncontained` or `full-screen`, and an `aria-label`. Put a `CarouselItemContent` in each `CarouselItem`, rendered as a link or button so that the keyboard can reach it. A picture or video in it fills the item. Text can adapt to its size with classes such as `@max-[7rem]:hidden`. Set the height on the `CarouselContent`, or on the `Carousel` for `full-screen` |
| Large item width | `itemSize`, the preferred width in pixels. Without it, heroes show one large item, and multi-browse items are about 186px wide. `uncontained` also takes classes such as `basis-1/2`, or `basis-auto aspect-video` for items of different widths |
| Show all items | On pages that scroll vertically, add a "Show all" button below the carousel or an arrow `IconButton` next to its title. `CarouselPrevious` and `CarouselNext` go below or above too, as Material wants no buttons in or beside a carousel |
| Rich tooltip | `RichTooltip` with a `RichTooltipTrigger` and, in a `RichTooltipContent`, an optional `RichTooltipTitle`, a `RichTooltipDescription` and optional `RichTooltipActions` with one or two `RichTooltipAction`s. It opens on hover, on keyboard focus and when a finger holds the trigger. Do not put anything in it that people must know. For fields and other controls, use a `Popover` |
| Persistent rich tooltip | `<RichTooltip persistent>`. It opens with a click and stays until people press something else. `defaultOpen` shows it when the page loads, for example to explain a new feature |
| Primary and secondary tabs | `TabsList` with `variant` `default` and `line` |

### Button sizes

`Button`, `IconButton` and `Toggle` keep the shadcn/ui names. For `Button` and `Toggle`, add `icon-` for the icon version, such as `icon-lg`, and use `icon` for the default.

| Material | Size | Height |
|----------|------|--------|
| Extra small | `sm`, or `xs` | 32px |
| Small | `default` | 40px |
| Medium | `lg` | 56px |
| Large | `xl` | 96px |
| Extra large | `2xl` | 136px |

On touch screens, buttons smaller than 48px still respond to taps in a 48px area. Leave 8px between 40px buttons and 16px between 32px ones, so these areas do not overlap. `ButtonGroup` and `ToggleGroup` do this for you.

`IconButton` also has a `width` of `narrow`, `default` or `wide`.

### Shapes

`Shape` crops an image or a background to one of Material's 35 shapes. When `shape` changes, it morphs. `shapeNames` lists them all.

```tsx
<Shape shape="cookie-9" className="size-40" render={<img src="photo.jpg" alt="…" />} />

<Shape shape={isDone ? "heart" : "circle"} className="size-14">
  <Icon>check</Icon>
</Shape>
```

It fills its box, so an element that is not square stretches the shape. To morph on hover, give CSS the other shape with `getShapePath`:

```tsx
<Shape
  shape="circle"
  className="size-14 hover:[clip-path:var(--hover-shape)]!"
  style={{ "--hover-shape": getShapePath("flower") } as React.CSSProperties}
/>
```

Material advises to use shapes sparingly, and not for containers with a lot of text. The crop also hides focus rings and shadows, so put a `Shape` inside a button instead of making it one.

### Charts

`ChartContainer`, `ChartTooltip` and `ChartLegend` style the charts of [Recharts](https://recharts.org). Only projects that use them need Recharts. The shadcn CLI installs it with the `chart` component. With the npm package, run `npm install recharts` and import from `@tailmater/react/chart`:

```tsx
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@tailmater/react/chart";
import { Bar, BarChart, XAxis } from "recharts";

const config = { visitors: { label: "Visitors", color: "var(--chart-1)" } };

<ChartContainer config={config}>
  <BarChart data={data} aria-label="Visitors per month">
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Bar dataKey="visitors" fill="var(--color-visitors)" radius={[4, 4, 0, 0]} />
  </BarChart>
</ChartContainer>;
```

- Material 3 has no charts. The colors, type and corners come from the theme, and the tooltip looks like a rich tooltip.
- `--chart-1` to `--chart-5` can be told apart with and without color blindness, in light and dark. Add a legend or labels anyway, so that color is never the only difference.
- Give every chart an `aria-label`. People can focus it and read its values with the arrow keys. When the exact numbers matter, show them in a `Table` too.
- In a right-to-left layout, add `reversed` to the horizontal axis and `orientation="right"` to the vertical one.

### Chat

`Message`, `Bubble`, `Marker`, `Attachment` and `MessageScroller` are the parts of a chat. Material 3 has none of them, so they take their colors, corners and type from the theme.

```tsx
<MessageScrollerProvider autoScroll defaultScrollPosition="end">
  <MessageScroller className="h-96">
    <MessageScrollerViewport aria-label="Chat with Ana">
      <MessageScrollerContent className="p-4">
        {messages.map(({ id, sender, text }) => (
          <MessageScrollerItem key={id} messageId={id}>
            <Message align={sender === "You" ? "end" : "start"}>
              <MessageContent>
                <MessageHeader>{sender}</MessageHeader>
                <Bubble variant={sender === "You" ? "default" : "muted"}>
                  <BubbleContent>{text}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          </MessageScrollerItem>
        ))}
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton />
  </MessageScroller>
</MessageScrollerProvider>
```

- With `autoScroll`, it stays at the newest message until people scroll up. The `MessageScrollerButton` brings them back. So does `scrollToEnd` from `useMessageScroller`, for example when they send a message.
- Screen readers hear the messages that are added. They do not notice the side a message is on, so name its sender in a `MessageHeader`, with `className="sr-only"` when it should not show.
- A `BubbleGroup` holds what one person sent in a row. It keeps the bubbles close together, with small corners between them.
- The `state` of an `Attachment` is only visible, so say it in its `AttachmentDescription` too, like "Uploading" or "Too large".
- Give an `AttachmentTrigger`, an `AttachmentAction` and `BubbleReactions` with only emoji an `aria-label`. The reactions also need `role="img"`.
- `Trace` lists the steps an assistant went through. A `TraceCollapsible` holds a step with details, and a `TraceLine` in a link or button is clickable. The `status` of a line is only visible, so say it in the `TraceTitle` too, like "Running the tests" or "The tests failed".
- The class `shimmer` animates text such as "Thinking" in a `MarkerContent`. It stands still for people who prefer reduced motion.

### Questionnaire

`Questionnaire` is a form that asks one question at a time. `onSubmit` gets the answers as form data, by the `name` of each `QuestionnaireItem`.

```tsx
<Questionnaire
  aria-label="Plan a trip"
  onSubmit={(event) => {
    event.preventDefault();
    save(new FormData(event.currentTarget));
  }}
>
  <QuestionnaireProgress />
  <QuestionnaireItem name="place" required>
    <QuestionnaireTitle>Where do you want to go?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="lake">The lake</QuestionnaireChoice>
      <QuestionnaireChoice value="sea">The sea</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
  </QuestionnaireItem>
  <QuestionnaireItem name="bring" multiple>
    …
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireSkip />
    <QuestionnaireNext />
    <QuestionnaireSubmit />
  </QuestionnaireActions>
</Questionnaire>
```

- The choices are radio buttons, or checkboxes with `multiple` on the item. A `QuestionnaireInput` takes an answer in people's own words. Name it with an `aria-label`.
- Questions that are not `required` can be skipped.
- `shortcuts` `letters` or `numbers` selects a choice with a key.
- On a server, pass the questions as `items` too, or the first one only shows once the page has loaded its JavaScript.
- To translate it, give the buttons and `QuestionnaireError` your own text. `QuestionnaireProgress` takes it as its content, and as `aria-valuetext` and `aria-label` for screen readers.

### Code

`CodeBlock` shows code with a title, line numbers and a copy button. `useHighlightedCode` adds colors to it with [Shiki](https://shiki.style). Only projects that use it need Shiki, which is about 12 MB in `node_modules`. In the browser, a language loads when it is first used. With the npm package, run `npm install shiki` and import from `@tailmater/react/highlight`. With the shadcn CLI, add `@tailmater/use-highlighted-code`.

```tsx
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@tailmater/react";
import { useHighlightedCode } from "@tailmater/react/highlight";

function Example({ code }: { code: string }) {
  const lines = useHighlightedCode(code, "tsx");

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle id="example-title">example.tsx</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent aria-labelledby="example-title" lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
```

- Without colors, put the text in the `CodeBlockContent` itself.
- The languages are Bash, CSS, diff, HTML, JavaScript, JSON, JSX, Markdown, Python, SQL, TSX, TypeScript and YAML, and `ansi` for the output of a terminal. Others show without colors. With the shadcn CLI, you can add more in `highlighter.tsx`.
- On a server, `await highlightCode(code, "tsx")` returns the same lines, or `null` for a language it does not know.
- The colors are `--primary`, `--code-string`, `--code-constant` and `--code-function`.
- Name the `CodeBlockContent` with an `aria-label` or `aria-labelledby`. People can focus it to scroll with the keyboard.

### Additions to the shadcn/ui components

- `AlertDialogAction`: a text button like `AlertDialogCancel`, following Material. As in shadcn/ui, it does not close the dialog by itself
- `Button`: `variant="elevated"`, sizes `xl` and `2xl`, and `shape` `round` or `square`
- `ButtonGroup`: `variant` `standard` or `connected`. The buttons of a `standard` group have space between them, and the ones beside a pressed button make room for it
- `Card`: `variant` `elevated`, `filled` or `outlined`
- `CardButton`: a card that is one large button, or a link with `render={<a href="…" />}`. `dragged` lifts it while people drag it. Use `Card` when it holds its own buttons
- `ChartTooltipContent`: read by screen readers while the arrow keys move through the chart
- `Checkbox`: an icon for the indeterminate state
- `ComboboxChip`: `removeLabel`, by default "Remove" and the chip's text
- `ComboboxInput`: a `TextField`, so it takes `label`, `variant`, `description`, `error` and `leading`
- `CodeBlockCopyButton`: `copiedLabel`, what screen readers say after copying
- `CollapsibleContent`: slides open and closed. Its `className` goes on an element inside, so padding moves along
- `CommandDialog`: fills the screen in windows narrower than 600px, with a back button that `backLabel` names
- `CommandItem`: found by its text without the names of its `Icon`s. Set `value` when the text comes from a component of your own
- `DialogContent`: `variant="fullscreen"`, for longer tasks. It fills windows narrower than 600px and is a basic dialog in larger ones, following Material. `DialogHeader` is the bar at the top and `DialogFooter` the one at the bottom
- `DialogHeader`: `divider`
- `DialogHeaderAction`: a text button in the bar of a full-screen dialog, like "Save". It replaces the `DialogFooter` there, and larger windows show only the footer, so put the action in both
- `Drawer`: the handle can be selected as well as dragged. It goes to the next of the `snapPoints`, then closes the drawer
- `DropdownMenuContent`: `grouped`, for a gap between groups instead of separators, and `color` `standard` or `vibrant`. Submenus take the color of the menu they are in
- `InputGroupButton`: `size="icon"`, the size of the icon buttons in a `TextField`
- `PaginationLink`: a real link instead of one with the role of a button, and `render` for the links of a router. To disable one, leave out the `href` and set `aria-disabled`
- `PopoverClose`: closes the `Popover` it is in
- `PopoverContent`: `anchor`, an element other than the trigger to open next to
- `Progress`: an animation while `value` is `null`, `shape` `flat` or `wavy`, and `thickness` in pixels
- `SelectContent`: opens below or above its field, following Material. `alignItemWithTrigger` puts the selected item over the field, like shadcn/ui
- `SelectTrigger`: looks like a `TextField`, so it takes `label`, `variant`, `description`, `error` and `leading`. `size="sm"` hides the label visually, but screen readers still read it
- `Slider`: a gap around the handle and a dot at the end of the track, `SliderLabel`, `SliderValue`, and an `aria-label` per thumb. `size` from `xs` (the default) to `xl`, an `icon` inside the track from `md` on, `centered` for a range with a middle, like -50 to 50, `stops` for a dot at every `step`, and `valueIndicator` for a bubble with the value while people move the handle, which follows `format`
- `Spinner`: the Material loading indicator, `contained`, and `role="progressbar"`
- `Switch`: `showIcons`, and a handle that people can drag
- `Tabs` and `ToggleGroup`: arrow keys follow `orientation`
- `ToggleGroup`: `required`, and spacing that follows the size of the items
- `Toggle`: `variant` `filled`, `secondary` and `elevated`, `shape`, and the sizes of `Button`. Use an `icon` size for a toggle with only an icon. `ToggleGroup` takes the same
- `Toast`: a toast with only a description is still named for screen readers

## Accessibility

Base UI provides roles, keyboard support and focus management. Tests run axe on the components.

High contrast themes, like the contrast themes of Windows, remove background colors and shadows. The components then show their edges with lines and what is selected in the theme's own highlight color. For your own components there are the classes `forced-colors:edge`, for a surface, and `forced-colors:highlight` and `forced-colors:edge-selected`, for what is selected.

A few things are up to you:

- Icon-only controls need an `aria-label`. TypeScript enforces this for `IconButton`, `SplitButtonTrigger`, `NavigationRailTrigger`, `Fab`, `FabMenuTrigger`, `CircularProgress`, navigation landmarks and search inputs.
- Name `Checkbox`, `Switch` and `RadioGroupItem` with a `<label>` or an `aria-label`, `CheckboxGroup` and `RadioGroup` with an `aria-label` or the `FieldLegend` of a `FieldSet` around them, `Progress` with a `ProgressLabel` or an `aria-label`, and `ScrollField` and `TimePicker` with an `aria-label` or `aria-labelledby`. The time and date pickers take translations of their texts in `labels`.
- Give every `Dialog`, `AlertDialog`, `Drawer`, `Sheet` and `Popover` a title. A `PopoverContent` without room for one takes an `aria-label`.
- Name a `Command` with its `label`, and an `InputOTP` with a `FieldLabel` with `htmlFor` or an `aria-label`. For a wrong code, set `aria-invalid` on the `InputOTP`.
- Name an `InputGroupInput` or `InputGroupTextarea` with a `FieldLabel` with `htmlFor` or an `aria-label`. Screen readers do not read the text in an `InputGroupAddon` along with it, so link text that matters with `aria-describedby`.
- Give every `ResizableHandle` an `aria-label` that says what it resizes, like "Width of the messages". People can move it with the arrow keys.
- A `HoverCard` does not open on touch screens, and screen readers do not know about it. Only show what the page behind its link also has. For an explanation, use a `RichTooltip`.
- People cannot swipe a `SwipeToDismiss` with a keyboard or screen reader, so offer the same actions in a button or menu in the item. When the item with the focus is removed, the focus moves to the next one. After the last one, move it yourself.
- Name a `NativeSelect` with a `FieldLabel` with `htmlFor` or an `aria-label`.
- Name a `ScrollArea` with an `aria-label` or `aria-labelledby`. People can focus it to scroll with the keyboard.
- Name a `SelectTrigger` with its `label`, a `FieldLabel` with `htmlFor` or an `aria-label`, and a `Menubar` with an `aria-label`.
- An `Alert` that appears interrupts screen readers. When it can wait, add `role="status"`.
- When an `Empty` replaces something people were using, like a list after a search, put it in an element with `role="status"` that is always on the page. Its title is not a heading, so add one with `<EmptyTitle role="heading" aria-level={2}>` where the page needs it.
- While `Skeleton`s stand in for content, set `aria-busy` on the element around them.
- For links that look like buttons, use `<a className={buttonVariants()}>`, which keeps link semantics.

## Migrating from the Radix version

| Before | Now |
|--------|-----|
| `<DialogTrigger asChild><Button>Open</Button></DialogTrigger>` | `<DialogTrigger render={<Button />}>Open</DialogTrigger>` |
| `<Button asChild><a href="…">` | `<a className={buttonVariants()} href="…">` |
| `<Button variant="filled">`, `tonal`, `outlined`, `text` | `default`, `secondary`, `outline`, `ghost` |
| `<Button variant="fab" size="fabIcon">` | `<Fab aria-label="…">` |
| `<Button variant="text" size="icon">` | `<IconButton aria-label="…">` |
| `<Accordion type="single" collapsible defaultValue="a">` | `<Accordion defaultValue={["a"]}>`, plus `multiple` for several |
| `<SegmentedButton type="single" defaultValue="a">` with `SegmentedButtonItem` | `<ToggleGroup spacing={0} variant="secondary" required defaultValue={["a"]}>` with `ToggleGroupItem`. For several values, use `multiple` instead of `required` |
| `<Snackbar open>` with `SnackbarViewport` | One `<Toaster />` in the app, then `toast.add({ description })` |
| `<TabsTrigger variant="secondary">` | `<TabsList variant="line">` |
| Dialogs without a close button | `<DialogContent showCloseButton={false}>` |
| `DropdownMenuItem onSelect` | `DropdownMenuItem onClick` |
| `DropdownMenuLabel` anywhere | `DropdownMenuLabel` inside `DropdownMenuGroup` |
| `data-[state=checked]:`, `data-[state=open]:` | `data-checked:`, `data-open:` |
| `tailmaterPlugin` in `tailwind.config.js` | `@import "@tailmater/react/theme.css"` |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for information on how to run this project locally and contribute.

## License

MIT
