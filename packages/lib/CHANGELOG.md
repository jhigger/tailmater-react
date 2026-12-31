# @tailmater/react

## 0.10.3

### Patch Changes

- 67789f9: Turn the arrows of `Select`, `Combobox` and `NavigationMenu` faster, without swinging past their end

## 0.10.2

### Patch Changes

- eecdd04: Open the list of `Select` at the same time as its label moves up

## 0.10.1

### Patch Changes

- eb2216e: Return the label of an empty `Select` to its place after a click outside the list
- 0380696: Fix the page jumping back when it is scrolled up to a `MessageScroller`
- d22752d: Stop the animations of `Progress`, `CircularProgress` and `Spinner` while they are out of view. They slowed down the whole page
- 54ad862: Make the label of `Select` and `TextField` move smoothly

## 0.10.0

### Minor Changes

- 0e40863: Add `NumberField`, a `TextField` for amounts with buttons that lower and raise them. Also adds `PlusIcon`, and a `control` prop for `TextField`.
- 2a6ffe4: Add `NavigationMenu` from shadcn/ui, for the links at the top of a website.
- a9cba6d: Add `PasswordField`, a `TextField` with a button that shows the password. Also adds `EyeIcon` and `EyeOffIcon`.
- e7f6778: Add `CheckboxGroup`, for checkboxes that share a value, with an optional one that selects all of them.
- 7038771: Add SwipeToDismiss, for list items that people swipe sideways to delete them or do something else. ListItem takes `render`
- 811f004: Add `Meter`, for a known amount such as used storage.

### Patch Changes

- 811f004: Show the line of a `Progress` in high contrast themes.
- e7f6778: Show an indeterminate `Checkbox` with `aria-invalid` in the error color.
- 811f004: In right-to-left layouts, put `ProgressValue` at the end of its line and indent the list of a `FieldError` on the right side.
- 829a0ff: Keep components and what is selected in them visible in high contrast themes, which remove background colors and shadows

## 0.9.0

### Minor Changes

- 0baedfd: Add `Overflow`, `OverflowItem` and `ToolbarOverflow`, which move the actions that do not fit into a menu. They work in app bars, toolbars and button groups. Also adds `MoreVerticalIcon`.
- 4fcdc95: People can drag the handle of a `Switch`, and it grows while it is pressed.

## 0.8.0

### Minor Changes

- 8f226d0: Add `InputGroup`, a field with text, icons or buttons attached, like "https://" before an address or a row of actions below a message.
- f55ca06: Add `CodeBlock`, and `@tailmater/react/highlight` to color its code with Shiki.
- 484cd51: Add `Popover`, a box that opens from a button and can hold anything, like a short form. `DatePicker` now uses it.
- bca6a2c: Add `ResizablePanelGroup`, `ResizablePanel` and `ResizableHandle`, for panels people can resize, with Material's drag handle.
- 19804ae: Add `Questionnaire`, a form that asks one question at a time.
- 022223a: Add `Message`, `Bubble`, `MessageScroller`, `Attachment` and `Marker`, the parts of a chat.
- 1285c67: Add `Trace`, the steps that an assistant or a job went through.
- f836d6c: Add `NativeSelect`, `Kbd`, `HoverCard`, `AspectRatio` and `DirectionProvider`.
- b0d2dd9: Add `Empty`, the message people see when there is nothing to show yet, with an icon or a `Shape`, a text and buttons.
- 6d84725: Give `<DialogContent variant="fullscreen">` Material's layout: a bar that stays at the top with the close button first, an optional `divider` and the new `DialogHeaderAction`, and a `DialogFooter` that is a bar at the bottom. It now fills only windows narrower than 600px and is a basic dialog in larger ones. A dialog that opens from another one now dims it.
- 65d5bf9: Add `ScrollArea` and `ScrollBar`, for scrollbars that look the same in every browser.
- 0c791d6: Add `Collapsible`, which shows or hides one section.

### Patch Changes

- 295071c: Fix a jump at the end of the opening animation of a detached standard side sheet.

## 0.7.0

### Minor Changes

- 1578c9c: `Slider`: `stops` shows a dot at every `step`, and `valueIndicator` shows the value in a bubble at the handle while people move it.
- 39577fa: `CardButton` is a card that is one large button or link, with Material's hovered, focused, pressed, dragged and disabled states.
- 6e8ce94: `<Sheet variant="standard">` stays beside the content instead of covering it, with an optional `divider`. `detached` keeps a side sheet 16px away from the edges. Following Material, `SheetFooter` now aligns its buttons to the start, and side sheets are at most 400px wide.
- 789cf3f: `ScrollField`, and the time pickers with it, can be dragged with a mouse.

### Patch Changes

- 90dbe38: A page with a `Command` list no longer scrolls to it when the page loads.

## 0.6.0

### Minor Changes

- 490d326: The theme sets the background and text color of the page, so dark mode covers all of it, and has colors for shadcn/ui's sidebar

## 0.5.0

### Minor Changes

- 831bbe4: Add `Command` and `InputOTP`. Disabled `PaginationLink`s keep the role of a link, so screen readers read their label. `FieldDescription` lines up with its field in right-to-left layouts.
- 5303a4d: Add shadcn/ui's `Alert`, `Breadcrumb`, `Pagination` and `Skeleton` in Material styling. `PaginationLink` is a real link and takes `render` for the links of a router

## 0.4.0

### Minor Changes

- c1b690f: Add shadcn/ui's `ChartContainer`, `ChartTooltip` and `ChartLegend` for Recharts, and the chart colors `--chart-1` to `--chart-5`, which work in light and dark and with color blindness. Import them from `@tailmater/react/chart` and install `recharts` next to it. Projects without charts do not need it
- 59ca69c: Add DatePicker, DatePickerDialogContent and DateRangePickerDialogContent, and shadcn/ui's Calendar in Material styling
- 5c0e092: Add shadcn/ui's `Select`, `AlertDialog`, `ContextMenu` and `Menubar` in Material styling. `SelectTrigger` looks like a `TextField` and takes its `label`, `variant`, `description`, `error` and `leading`. Submenus of a `DropdownMenu` open to the left in right-to-left layouts
- 87a6795: Add RichTooltip, a tooltip with an optional title and buttons
- df606ce: Add shadcn/ui's `Carousel` with Material layouts: `layout` is `multi-browse`, `hero`, `center-aligned-hero`, `uncontained` or `full-screen`, and `itemSize` sets the width of the large items. `CarouselItemContent` is the visible part of an item, which changes its size while scrolling

### Patch Changes

- c3230ee: One notch of a mouse wheel moves a `ScrollField`, and the scroll fields of a `TimePicker`, by one value instead of two. The page behind them no longer scrolls at the last value in Firefox and Safari

## 0.3.0

### Minor Changes

- be806d4: `ChipGroup` makes chips one Tab stop with arrow keys between them, as Material asks.

## 0.2.2

### Patch Changes

- 43dd0ea: Pictures in `ListItemMedia` and `Chip` are cropped to fit instead of squashed.
- d2bc9cc: Delete and Backspace remove a focused `InputChip`, and removing one moves the focus to the chip next to it.

## 0.2.1

### Patch Changes

- af2ff82: The README explains how to load a much smaller icon font, 465 KB instead of 4 MB or a few KB with only the icons you use, and how to set up right-to-left pages.

## 0.2.0

### Minor Changes

- 059fe55: Replace the Radix components with the shadcn/ui Base UI set in Material styling, add the remaining Material components, and publish them all as a shadcn registry. Names and props now follow shadcn/ui; see "Migrating from the Radix version" in the README.

  Compared with the Radix version, sizes and colors now follow the Material 3 specification: buttons and segmented buttons are 40px high on every screen, the FAB has a level 3 shadow, the search bar has no border, and chips have a lighter outline. The slider and progress indicators have the look of the December 2023 refresh, and `CircularProgress` is 40px instead of 48px. New are `Drawer` (bottom sheet), `Combobox` (text field with a dropdown menu), and avatars, icons and selection for `InputChip`.

  The theme has the foundations of Material 3 Expressive: corner sizes (`--corner-*`), motion (`motion-spatial-*` and `motion-effects-*`) and the type scale with emphasized styles (`type-*`). Components use these corners, so they now have the same shape in shadcn projects as in the package.

  Buttons, icon buttons and toggles have the five Expressive sizes, a `round` or `square` shape, and corners that change when they are pressed or selected. `IconButton` also has `narrow` and `wide` widths. The default icon button is 40px instead of 48px, `lg` buttons are 56px, side padding on default buttons is 16px, and outlined buttons have a lighter outline and neutral text. `Icon` follows the icon size of the button around it.

  `FilterChip` and `InputChip` have Expressive corners: 12px, and fully rounded when selected. `FilterChip` takes an `icon`. `Chip` is deprecated, because Material replaced assist and suggestion chips with extra-small square buttons.

  Text fields have the Expressive look: 16px corners, no line under filled fields, and the label inside outlined ones. A focused field has an outline, and an invalid one gets a red background or outline and an error icon. `TextFieldGroup` connects related fields. `TextField` now shows the message of a failed browser or `validate` check, which was blank before. `Input`, `Textarea` and `ComboboxChips` have the same corners, focus and hover states.

  `ButtonGroup` keeps related buttons together, and the ones beside a pressed button make room for it. `ToggleGroup` does the same, spaces its items by their size, and forms a connected button group with `spacing={0}`. Its new `required` prop keeps one item selected. `SegmentedButton` is deprecated, because Material replaced it with the connected button group.

  `SplitButton` joins a main action to a button that opens a menu of related actions.

  `Toolbar` holds the actions of a page. It is `docked` at the bottom of the window or `floating`, horizontal or vertical, in `standard` or `vibrant` colors. `BottomAppBar` is deprecated, because Material replaced it with the docked toolbar.

  `NavigationRail` can expand, inside a `NavigationRailProvider` with a `NavigationRailTrigger`: beside the page, over it with `modal`, or only on demand with `hideWhenCollapsed`. `NavigationRailSection` holds destinations that only show when expanded. The rail is 96px wide, was 80px, and has the color of the page. `NavigationBar` is 64px high, was 80px, and puts labels beside the icons from 600px on. `NavigationDrawer` is deprecated, because Material replaced it with the expanded rail.

  `TopAppBar` has the variants `medium-flexible`, `large-flexible` and `search`, centered text with `align`, and a subtitle. It has the color of the page, and `scrolled` fills it. `center`, `medium` and `large` are deprecated, because Material replaced them.

  `Fab` has the sizes `md`, `extended-md` and `extended-lg`. Its variants have Material's new names: `primary`, `secondary` and `tertiary` are now `primary-container` (the default), `secondary-container` and `tertiary-container`, and the old names have the new solid colors. The label of an extended FAB is larger. `sm` and `surface` are deprecated, because Material no longer recommends them. The theme has a new `tertiary` color.

  `List` has a `segmented` variant, with filled items and a small gap between them. An item gets a color and rounder corners when it is selected, by `aria-current` or `aria-pressed` on its `ListItemButton` or by a checkbox, radio button or switch in it. Buttons for other actions can go in a `ListItemTrailing` after the `ListItemButton`. Items are 52px high, were 56px, with less space at the end and 20px icons.

  `DropdownMenu` has the Expressive look: rounder corners, 20px icons, a colored background for checked items, and submenus that take over the focus from their menu. `DropdownMenuContent` has `grouped`, for a gap between groups, and the `color` `vibrant`. The check mark is now before the text. Menus are as wide as their content, up to 280px, instead of at least 200px. `ComboboxContent` has the same look.

  `SearchBar` grows by 12px on both sides on focus. `SearchResults` has the color of the bar and sits right below it, and `SearchResultGroup`, `SearchResultLabel` and `SearchResultCollection` divide the results into groups with a gap between them. `SearchAutocomplete` opens its results on a click, before anything is typed. They fill the screen in windows narrower than 600px, and in larger ones they are at least 240px high and the page behind them is dimmed.

  `Spinner` is the Material loading indicator: a shape that turns and morphs while something loads, for waits of up to about 5 seconds. `contained` puts a circle behind it.

  `FabMenu` opens two to six related actions from a `Fab`, which turns into the button that closes it.

  `Progress` and `CircularProgress` can be wavy, with `shape="wavy"`, and have a `thickness`. While the progress is unknown, `Progress` leaves a gap between the moving lines and the track.

  `Slider` has five sizes, an `icon` inside the track that moves past the handle at low values, and a `centered` variant that fills the track from the middle.

  `ScrollField` selects a value, mostly a number, by swiping, scrolling or with the keyboard. It can loop, and `mode="input"` turns it into a text input. The theme has a new `surface-container-lowest` color.

  `TimePicker` sets a time in the page with scroll fields or by typing, and `TimePickerDialogContent` does so in a dialog, with a dial or scroll fields. Both have 12-hour and 24-hour time.

  `Shape` crops an image or a background to one of the 35 shapes of Material, and morphs when its `shape` changes. `getShapePath` gives a shape as a value for `clip-path`.
