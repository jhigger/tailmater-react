import * as React from "react";
import { Outlet, createRootRoute, HeadContent, Scripts, useMatches } from "@tanstack/react-router";
import appCss from "../style.css?url";
import { Header } from "../components/Header";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Preloader } from "../components/Preloader";
import { initThemeScript } from "../utils/theme";

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    title?: string;
  }
}

// The full font during development, so that a new icon shows up without a restart.
const iconNames = import.meta.env.DEV ? "" : `&icon_names=${import.meta.env.ICON_NAMES}`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Tailmater React Docs",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: `${import.meta.env.BASE_URL}src/img/logo.png` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&display=block${iconNames}`,
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  const matches = useMatches();
  const title = matches.find((match) => match.staticData.title)?.staticData.title ?? "Components";

  return (
    <RootDocument>
      <Header title={title} />
      <main className="flex flex-row gap-4 md:pl-24 px-2 md:pr-0 pt-20 md:pt-0">
        <Navigation />
        <div className="peer flex flex-col w-full gap-12 md:gap-2 overflow-hidden">
          <Outlet />
        </div>
        <Preloader />
      </main>
      <Footer />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: initThemeScript }} />
      </head>
      <body className="font-sans text-base font-normal bg-surface-container-low text-foreground">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
