import { Demo, Section } from "../Showcase";
import {
  Button,
  ButtonGroup,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Fab,
  FabMenu,
  FabMenuContent,
  FabMenuItem,
  FabMenuTrigger,
  Icon,
  IconButton,
  SplitButton,
  SplitButtonAction,
  SplitButtonTrigger,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tailmater/react";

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

export function ActionsSection() {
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
