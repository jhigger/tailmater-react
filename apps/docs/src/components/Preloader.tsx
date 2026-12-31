import { Spinner } from "@tailmater/react";

/** Covers the page while there is only a header and a footer. */
export function Preloader() {
  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-surface-container-low">
      <Spinner aria-label="Loading page" className="size-24" />
    </div>
  );
}
