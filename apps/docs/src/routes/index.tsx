import { Toaster } from "@tailmater/react";
import { createFileRoute } from "@tanstack/react-router";
import { Hydrate } from "@tanstack/react-start";
import { visible } from "@tanstack/react-start/hydration";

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

/** Keeps the sections below out of view, and so unloaded, until this one is there. */
const placeholder = <div className="h-screen" />;

function Home() {
  return (
    <>
      <div className="flex flex-col gap-12 md:gap-4">
        <ActionsSection />
        {/* Each of these gets its own script, so opening the page stays fast. */}
        <Hydrate when={visible()} prefetch={ahead} fallback={placeholder}>
          <CommunicationSection />
        </Hydrate>
        <Hydrate when={visible()} prefetch={ahead} fallback={placeholder}>
          <ContainmentSection />
        </Hydrate>
        <Hydrate when={visible()} prefetch={ahead} fallback={placeholder}>
          <ChartDemos />
        </Hydrate>
        <Hydrate when={visible()} prefetch={ahead} fallback={placeholder}>
          <NavigationSection />
        </Hydrate>
        <Hydrate when={visible()} prefetch={ahead} fallback={placeholder}>
          <SelectionSection />
        </Hydrate>
        <Hydrate when={visible()} prefetch={ahead} fallback={placeholder}>
          <TextInputsSection />
        </Hydrate>
      </div>
      <Toaster />
    </>
  );
}
