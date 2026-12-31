import * as React from "react";
import { Spinner, Toaster } from "@tailmater/react";
import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { Hydrate } from "@tanstack/react-start";
import { load, visible } from "@tanstack/react-start/hydration";

import { ChartDemos } from "../components/ChartDemos";
import { ActionsSection } from "../components/sections/Actions";
import { CommunicationSection } from "../components/sections/Communication";
import { ContainmentSection } from "../components/sections/Containment";
import { NavigationSection } from "../components/sections/Navigation";
import { SelectionSection } from "../components/sections/Selection";
import { TextInputsSection } from "../components/sections/TextInputs";

export const Route = createFileRoute("/")({
  component: Home,
  staticData: {
    title: "Components",
  },
});

/** When to download the script of a section. It starts at 600px, the default of `visible`. */
const ahead = visible({ rootMargin: "1500px" });

/** Shows while a section loads, in place of blank space. */
const placeholder = (
  <div className="flex h-screen items-center justify-center">
    <Spinner aria-label="Loading section" />
  </div>
);

function Home() {
  // The HTML of the page has all sections, so they can wait until they are about to be seen. Coming
  // from another page there is no HTML, and waiting would show blank space.
  const isHydrated = useHydrated();
  const [when] = React.useState(() => (isHydrated ? load() : visible()));
  return <Sections when={when} />;
}

/** Memoized, because rendering a section again before it has started would remove its HTML. */
const Sections = React.memo(function Sections({
  when,
}: Pick<React.ComponentProps<typeof Hydrate>, "when">) {
  return (
    <>
      <div className="flex flex-col gap-12 md:gap-4">
        <ActionsSection />
        {/* Each of these gets its own script, so opening the page stays fast. */}
        <Hydrate when={when} prefetch={ahead} fallback={placeholder}>
          <CommunicationSection />
        </Hydrate>
        <Hydrate when={when} prefetch={ahead} fallback={placeholder}>
          <ContainmentSection />
        </Hydrate>
        <Hydrate when={when} prefetch={ahead} fallback={placeholder}>
          <ChartDemos />
        </Hydrate>
        <Hydrate when={when} prefetch={ahead} fallback={placeholder}>
          <NavigationSection />
        </Hydrate>
        <Hydrate when={when} prefetch={ahead} fallback={placeholder}>
          <SelectionSection />
        </Hydrate>
        <Hydrate when={when} prefetch={ahead} fallback={placeholder}>
          <TextInputsSection />
        </Hydrate>
      </div>
      <Toaster />
    </>
  );
});
