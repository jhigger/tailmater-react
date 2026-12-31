import * as React from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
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
  SwipeToDismiss,
  SwipeToDismissAction,
  toast,
} from "@tailmater/react";

import { Demo } from "./Showcase";

const allMails = [
  { id: 1, sender: "Ana Reyes", subject: "Photos from the lake", isRead: false },
  { id: 2, sender: "Ben Cruz", subject: "Lunch on Friday?", isRead: false },
  { id: 3, sender: "Library", subject: "Two books are due soon", isRead: true },
  { id: 4, sender: "Carla Diaz", subject: "Tickets for Saturday", isRead: false },
];

export function SwipeDemo() {
  const [mails, setMails] = React.useState(allMails);

  function toggleRead(id: number) {
    setMails((current) =>
      current.map((mail) => (mail.id === id ? { ...mail, isRead: !mail.isRead } : mail)),
    );
  }

  function remove(id: number) {
    setMails((current) => current.filter((mail) => mail.id !== id));
    toast.add({
      description: "Mail deleted",
      actionProps: {
        children: "Undo",
        // Filtering all mails puts it back in its old place.
        onClick: () =>
          setMails((current) =>
            allMails
              .filter((mail) => mail.id === id || current.some((other) => other.id === mail.id))
              .map((mail) => current.find((other) => other.id === mail.id) ?? mail),
          ),
      },
    });
  }

  return (
    <Demo
      title="Swipe to dismiss"
      framed
      className="w-[360px] max-w-full bg-surface-container-high p-4"
    >
      <List variant="segmented" aria-label="Mails">
        {mails.map(({ id, sender, subject, isRead }) => {
          const readAction = isRead ? "Mark as unread" : "Mark as read";
          const readIcon = isRead ? "mark_email_unread" : "mark_email_read";
          return (
            <SwipeToDismiss
              key={id}
              onSwipe={(side) => (side === "start" ? toggleRead(id) : remove(id))}
            >
              <SwipeToDismissAction side="start" keepsItem>
                <Icon>{readIcon}</Icon>
              </SwipeToDismissAction>
              <SwipeToDismissAction side="end" variant="destructive">
                <Icon>delete</Icon>
              </SwipeToDismissAction>
              <ListItem render={<div />}>
                <ListItemButton>
                  <ListItemMedia>
                    <Icon filled={!isRead}>{isRead ? "drafts" : "mail"}</Icon>
                  </ListItemMedia>
                  <ListItemContent>
                    <ListItemTitle className={isRead ? undefined : "type-emphasized"}>
                      {sender}
                    </ListItemTitle>
                    <ListItemDescription>{subject}</ListItemDescription>
                  </ListItemContent>
                </ListItemButton>
                <ListItemTrailing>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<IconButton aria-label={`Actions for the mail from ${sender}`} />}
                    >
                      <Icon>more_vert</Icon>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => toggleRead(id)}>
                        <Icon>{readIcon}</Icon>
                        {readAction}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => remove(id)}>
                        <Icon>delete</Icon>
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </ListItemTrailing>
              </ListItem>
            </SwipeToDismiss>
          );
        })}
      </List>
      {mails.length === 0 && (
        <Button variant="ghost" onClick={() => setMails(allMails)}>
          Bring the mails back
        </Button>
      )}
    </Demo>
  );
}
