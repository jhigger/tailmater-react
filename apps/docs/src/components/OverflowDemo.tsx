import * as React from "react";
import {
  Button,
  ButtonGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Icon,
  IconButton,
  Overflow,
  OverflowItem,
  Slider,
  Toolbar,
  ToolbarButton,
  ToolbarOverflow,
  TopAppBar,
  TopAppBarActions,
  TopAppBarTitle,
} from "@tailmater/react";

import { Demo } from "./Showcase";

const actions = [
  { name: "Archive", icon: "archive" },
  { name: "Delete", icon: "delete" },
  { name: "Snooze", icon: "snooze" },
  { name: "Label", icon: "label" },
  { name: "Print", icon: "print" },
  { name: "Mute", icon: "volume_off" },
];

function menuItem({ name, icon }: (typeof actions)[number]) {
  return (
    <DropdownMenuItem>
      <Icon>{icon}</Icon>
      {name}
    </DropdownMenuItem>
  );
}

const toolbarItems = actions.map((action) => (
  <OverflowItem key={action.name} menuItem={menuItem(action)}>
    <ToolbarButton render={<IconButton aria-label={action.name} />}>
      <Icon>{action.icon}</Icon>
    </ToolbarButton>
  </OverflowItem>
));

export function OverflowDemo() {
  const [width, setWidth] = React.useState(300);

  return (
    <Demo title="Actions that do not fit" className="flex w-[412px] max-w-full flex-col gap-6">
      <Slider
        aria-label="Space for the actions"
        min={160}
        max={412}
        value={width}
        onValueChange={(value) => setWidth(value as number)}
      />
      <div className="flex max-w-full flex-col gap-6" style={{ width }}>
        <TopAppBar>
          <IconButton aria-label="Back">
            <Icon>arrow_back</Icon>
          </IconButton>
          <TopAppBarTitle render={<div />}>Mail</TopAppBarTitle>
          <TopAppBarActions>
            <Overflow maxItems={4}>
              {actions.map((action) => (
                <OverflowItem key={action.name} menuItem={menuItem(action)}>
                  <IconButton aria-label={action.name}>
                    <Icon>{action.icon}</Icon>
                  </IconButton>
                </OverflowItem>
              ))}
            </Overflow>
          </TopAppBarActions>
        </TopAppBar>
        <Toolbar variant="floating" aria-label="Selected email">
          <ToolbarOverflow>{toolbarItems}</ToolbarOverflow>
        </Toolbar>
        <ButtonGroup aria-label="Reply">
          <Overflow
            trigger={
              <DropdownMenuTrigger
                render={<IconButton variant="secondary" aria-label="More ways to reply" />}
              >
                <Icon>more_vert</Icon>
              </DropdownMenuTrigger>
            }
          >
            {["Reply", "Reply all", "Forward"].map((name) => (
              <OverflowItem key={name} menuItem={<DropdownMenuItem>{name}</DropdownMenuItem>}>
                <Button variant="secondary">{name}</Button>
              </OverflowItem>
            ))}
          </Overflow>
        </ButtonGroup>
      </div>
      <div className="h-50">
        <Toolbar variant="floating" orientation="vertical" aria-label="Selected email, vertical">
          <ToolbarOverflow>{toolbarItems}</ToolbarOverflow>
        </Toolbar>
      </div>
    </Demo>
  );
}
