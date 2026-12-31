import {
  Icon,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@tailmater/react";

import { Demo } from "./Showcase";

const trips = [
  { title: "Mountains", text: "Huts and trails for every level", icon: "landscape" },
  { title: "Beaches", text: "Quiet bays and long walks", icon: "beach_access" },
  { title: "Cities", text: "Weekends full of food and art", icon: "location_city" },
  { title: "Rail trips", text: "See more on the way there", icon: "train" },
];

const help = ["Change a booking", "Travel insurance", "Contact us"];

export function NavigationMenuDemo() {
  return (
    <Demo title="Navigation menu" className="max-w-full">
      <NavigationMenu aria-label="Travel site">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink active href="#navigation" className={navigationMenuTriggerStyle()}>
              Home
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Trips</NavigationMenuTrigger>
            <NavigationMenuContent className="w-120">
              <ul className="grid sm:grid-cols-2">
                {trips.map(({ title, text, icon }) => (
                  <li key={title}>
                    <NavigationMenuLink closeOnClick href="#navigation">
                      <Icon className="text-muted-foreground">{icon}</Icon>
                      <span>
                        <span className="block type-title-small">{title}</span>
                        <span className="block text-muted-foreground">{text}</span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Help</NavigationMenuTrigger>
            <NavigationMenuContent className="w-56">
              <ul>
                {help.map((title) => (
                  <li key={title}>
                    <NavigationMenuLink closeOnClick href="#navigation">
                      {title}
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Demo>
  );
}
