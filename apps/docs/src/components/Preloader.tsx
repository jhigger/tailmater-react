import { Spinner } from "@tailmater/react";

/**
 * Covers the page while there is only a header and a footer. It goes after the content, which must
 * have the class `peer`. As the pending component of the router it would be replaced by a copy
 * when React starts, and the animation would start again.
 */
export function Preloader() {
  return (
    <div className="fixed inset-0 z-60 hidden items-center justify-center bg-surface-container-low peer-empty:flex">
      <Spinner aria-label="Loading page" className="size-24" />
    </div>
  );
}
