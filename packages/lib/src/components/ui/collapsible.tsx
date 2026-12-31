"use client"

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { cn } from "cn"

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  )
}

function CollapsibleContent({
  className,
  children,
  ...props
}: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      // The margin takes back the space of the padding inside.
      className="-mx-1 -my-1 h-(--collapsible-panel-height) overflow-hidden transition-[height,margin] duration-200 ease-out data-ending-style:my-0 data-ending-style:h-0 data-starting-style:my-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      {/* Room for focus rings, which would be cut off. It has to be inside the panel, or Base UI
      misses it when it measures the height. */}
      <div className="p-1">
        <div className={cn(className)}>{children}</div>
      </div>
    </CollapsiblePrimitive.Panel>
  )
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger }
