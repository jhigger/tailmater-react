"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"

import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icon"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

/** Space between items, in pixels. */
const ITEM_GAP = 8

const MIN_SMALL_SIZE = 40
const MAX_SMALL_SIZE = 56

/**
 * Items outside of the carousel. Below zero, they are gone a little before the scrolling ends,
 * because its slow last part would leave a thin line at the edge.
 */
const HIDDEN_SIZE = -8

/** Width of the large items of a multi-browse carousel, unless `itemSize` changes it. */
const DEFAULT_ITEM_SIZE = 186

/** How far a picture moves inside of its item, in percent of the item. */
const PARALLAX = 6

/** Layouts whose items are large, medium or small, depending on where they are. */
type DynamicLayout = "multi-browse" | "hero" | "center-aligned-hero"
type CarouselLayout = DynamicLayout | "uncontained" | "full-screen"

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  /** Only for the `uncontained` layout. The others have a fixed one. */
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
  /**
   * - `multi-browse`: large, medium and small items, to browse many at once
   * - `uncontained`: items keep their size and scroll past the edge, for example with text
   * - `hero`: one large item and a small preview of the next one
   * - `center-aligned-hero`: a large item between two small ones
   * - `full-screen`: one item at a time that scrolls vertically, for portrait windows
   */
  layout?: CarouselLayout
  /**
   * Preferred width of the large items in pixels. They grow or shrink a little to fill the
   * carousel, and wide carousels show more of them. Without it, a hero shows one large item.
   */
  itemSize?: number
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  slides: HTMLElement[]
  showItem: (index: number) => void
} & CarouselProps &
  Required<Pick<CarouselProps, "layout" | "orientation">>

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    React.useCallback((onChange) => {
      // Tests of other projects may run this in jsdom, which has no `matchMedia`.
      const list = window.matchMedia?.("(prefers-reduced-motion: reduce)")
      list?.addEventListener("change", onChange)
      return () => list?.removeEventListener("change", onChange)
    }, []),
    () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    () => false
  )
}

const NO_SLIDES: HTMLElement[] = []

/** Reads a value from the carousel, and again when it or its items change. */
function useApiValue<Value>(api: CarouselApi, getValue: () => Value) {
  return React.useSyncExternalStore(
    React.useCallback(
      (onChange) => {
        api?.on("reInit", onChange).on("select", onChange)
        return () => {
          api?.off("reInit", onChange).off("select", onChange)
        }
      },
      [api]
    ),
    getValue,
    getValue
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function mix(from: number, to: number, progress: number) {
  return from + (to - from) * progress
}

/** Where an item is in the carousel, in pixels from its start. */
type Frame = { offset: number; size: number }

type Arrangement = {
  /** Size of the carousel that this was made for. */
  size: number
  largeSize: number
  largeCount: number
  /** Scroll positions where the carousel can rest. At the first one, the first item is large. */
  positions: number[]
  /** The frames of all items for each of the positions. */
  frames: Frame[][]
}

/**
 * Finds the number and sizes of the items that fill the carousel, like Material's own
 * implementation for Android: large items stay as close as possible to the preferred size, a
 * small one is 40 to 56px and a medium one is between both.
 */
function fitItems(
  layout: DynamicLayout,
  size: number,
  count: number,
  itemSize?: number
) {
  const isHero = layout !== "multi-browse"
  const preferred = Math.min(
    itemSize ?? (isHero ? size : DEFAULT_ITEM_SIZE),
    size
  )
  const preferredSmall = clamp(preferred / 3, MIN_SMALL_SIZE, MAX_SMALL_SIZE)
  const preferredMedium = (preferred + preferredSmall) / 2

  let smallCount = 1
  if (isHero && count < 2) smallCount = 0
  if (layout === "center-aligned-hero" && count > 2) smallCount = 2
  // Without this much space, a large item would not be larger than the small ones.
  const largeMinimum = MIN_SMALL_SIZE * (isHero ? 1.25 : 1)
  if (size < smallCount * MIN_SMALL_SIZE + largeMinimum) smallCount = 0

  function fit(largeCount: number, mediumCount: number, smallCount: number) {
    const available =
      size - (largeCount + mediumCount + smallCount - 1) * ITEM_GAP
    const spare =
      available -
      largeCount * preferred -
      mediumCount * preferredMedium -
      smallCount * preferredSmall
    let small = smallCount
      ? clamp(
          preferredSmall + spare / smallCount,
          MIN_SMALL_SIZE,
          MAX_SMALL_SIZE
        )
      : 0
    let large =
      (available - (smallCount + mediumCount / 2) * small) /
      (largeCount + mediumCount / 2)
    let medium = mediumCount ? (large + small) / 2 : 0
    // Up to a tenth of the medium item helps the large ones to be closer to their size.
    if (mediumCount) {
      const change = clamp(
        (preferred - large) * largeCount,
        medium * -0.1,
        medium * 0.1
      )
      medium -= change
      large += change / largeCount
    }
    const isValid =
      (!smallCount || large > small) &&
      (!mediumCount || (large > medium && medium > small))

    // The browser lays out whole pixels, so the other items take what is left.
    const rest = (large - Math.floor(large)) * largeCount
    large = Math.floor(large)
    if (mediumCount) medium += rest
    else if (smallCount) small += rest / smallCount

    return {
      largeCount,
      large,
      // From the largest to the smallest.
      others: [
        ...Array.from({ length: mediumCount }, () => medium),
        ...Array.from({ length: smallCount }, () => small),
      ],
      difference: isValid ? Math.abs(preferred - large) : Infinity,
    }
  }

  const reserved = isHero
    ? smallCount * MIN_SMALL_SIZE
    : preferredMedium + smallCount * MAX_SMALL_SIZE
  const minLarge = Math.max(1, Math.floor((size - reserved) / preferred))
  const maxLarge = Math.ceil(size / preferred)

  function findBest(mediumCount: number, smallCount: number) {
    let best = fit(maxLarge, mediumCount, smallCount)
    let bestCost = best.difference
    for (let largeCount = maxLarge - 1; largeCount >= minLarge; largeCount--) {
      const candidate = fit(largeCount, mediumCount, smallCount)
      // More items are better when the sizes are equally good.
      const cost = candidate.difference * (maxLarge - largeCount + 1)
      if (cost < bestCost) {
        best = candidate
        bestCost = cost
      }
    }
    return best
  }

  let mediumCount = isHero ? 0 : 1
  let best = findBest(mediumCount, smallCount)
  if (best.difference === Infinity) {
    // Very narrow carousels have no space for a medium item.
    mediumCount = 0
    best = findBest(mediumCount, smallCount)
  }

  // With only a few items, the place of the small one would stay empty.
  const surplus = best.largeCount + best.others.length - count
  return surplus > 0
    ? findBest(mediumCount, Math.max(0, smallCount - surplus))
    : best
}

function getArrangement(
  layout: DynamicLayout,
  size: number,
  count: number,
  itemSize?: number
): Arrangement {
  const { large, largeCount, others } = fitItems(layout, size, count, itemSize)
  const visibleCount = largeCount + others.length
  // A centered layout starts with a small item, except at the beginning.
  const leadingCount =
    layout === "center-aligned-hero" ? Math.floor(others.length / 2) : 0
  const frames: Frame[][] = []

  // Each position has another first large item. At the end, the smaller ones move to the start,
  // so that the last items get large too.
  for (let first = 0; first <= Math.max(0, count - largeCount); first++) {
    const start = clamp(
      first - leadingCount,
      0,
      Math.max(0, count - visibleCount)
    )
    const afterCount = others.length - (first - start)
    const sizes = [
      ...others.slice(afterCount).reverse(),
      ...Array.from({ length: largeCount }, () => large),
      ...others.slice(0, afterCount),
    ]

    let offset = 0
    frames.push(
      Array.from({ length: count }, (_item, index) => {
        if (index < start) return { offset: 0, size: HIDDEN_SIZE }
        const itemSize = sizes[index - start]
        if (itemSize === undefined)
          return { offset: size + ITEM_GAP, size: HIDDEN_SIZE }
        const frame = { offset, size: itemSize }
        offset += itemSize + ITEM_GAP
        return frame
      })
    )
  }

  return {
    size,
    largeSize: large,
    largeCount,
    positions: frames.map(
      (items, first) => first * (large + ITEM_GAP) - (items[first]?.offset ?? 0)
    ),
    frames,
  }
}

/** Sizes and places the visible part of each item for the current scroll position. */
function paintArrangement(
  api: NonNullable<CarouselApi>,
  { largeSize, positions, frames }: Arrangement
) {
  // Past the ends, all items move together instead of changing their size.
  const scroll = clamp(
    -api.internalEngine().offsetLocation.get(),
    0,
    positions.at(-1)!
  )
  const next = positions.findIndex((position) => position > scroll)
  const to = next === -1 ? positions.length - 1 : next
  const from = Math.max(0, next === -1 ? to : to - 1)
  const distance = positions[to]! - positions[from]!
  const progress = distance ? (scroll - positions[from]!) / distance : 0

  api.slideNodes().forEach((slide, index) => {
    const start = frames[from]![index]
    const end = frames[to]![index]
    if (!start || !end) return
    const size = mix(start.size, end.size, progress)
    const offset = mix(start.offset, end.offset, progress)
    const slideOffset = index * (largeSize + ITEM_GAP) - scroll
    slide.style.setProperty("--carousel-visible-size", `${Math.max(0, size)}px`)
    slide.style.setProperty(
      "--carousel-visible-offset",
      `${offset - slideOffset}px`
    )
  })
}

function paintParallax(api: NonNullable<CarouselApi>, isVertical: boolean) {
  const view = api.rootNode().getBoundingClientRect()
  const shifts = api.slideNodes().map((slide) => {
    const rect = slide.getBoundingClientRect()
    const distance = isVertical
      ? (rect.top + rect.bottom - view.top - view.bottom) /
        (rect.height + view.height)
      : (rect.left + rect.right - view.left - view.right) /
        (rect.width + view.width)
    return -clamp(distance, -1, 1) * PARALLAX
  })
  api.slideNodes().forEach((slide, index) => {
    slide.style.setProperty("--carousel-parallax", `${shifts[index]}%`)
  })
}

/** Size of the items before the carousel is measured, and with reduced motion. */
function getStaticSize(layout: CarouselLayout, itemSize?: number) {
  const size = layout === "multi-browse" ? DEFAULT_ITEM_SIZE : undefined
  const preferred = itemSize ?? size
  // Heroes always show a part of the next item.
  const previews =
    layout === "hero" ? 1 : layout === "center-aligned-hero" ? 2 : 0
  const largest = previews
    ? `calc(100% - ${previews * (MIN_SMALL_SIZE + ITEM_GAP)}px)`
    : "100%"
  return preferred && layout !== "full-screen"
    ? `min(${preferred + ITEM_GAP}px, ${largest})`
    : largest
}

const focusableSelector = "a[href], button, input, select, textarea, [tabindex]"

function getFocusable(parent: ParentNode) {
  return Array.from(
    parent.querySelectorAll<HTMLElement>(focusableSelector)
  ).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(":disabled") &&
      (element.checkVisibility?.() ?? true)
  )
}

/** The focusable element before or after the carousel. */
function getNeighbor(carousel: HTMLElement, side: "before" | "after") {
  const position =
    side === "after"
      ? Node.DOCUMENT_POSITION_FOLLOWING
      : Node.DOCUMENT_POSITION_PRECEDING
  const elements = getFocusable(carousel.ownerDocument).filter(
    (element) =>
      !carousel.contains(element) &&
      carousel.compareDocumentPosition(element) & position
  )
  return side === "after" ? elements[0] : elements.at(-1)
}

function Carousel({
  layout = "uncontained",
  itemSize,
  orientation: orientationProp = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const direction = useDirection()
  const reducedMotion = useReducedMotion()
  const isFullScreen = layout === "full-screen"
  const dynamicLayout =
    layout === "uncontained" || layout === "full-screen" ? null : layout
  const orientation = isFullScreen
    ? "vertical"
    : dynamicLayout
      ? "horizontal"
      : orientationProp
  const arrangementRef = React.useRef<Arrangement | null>(null)

  const align = React.useCallback(
    (viewSize: number, itemSize: number, index: number) => {
      const arrangement = arrangementRef.current
      if (arrangement) return arrangement.frames[index]?.[index]?.offset ?? 0
      return layout === "center-aligned-hero" ? (viewSize - itemSize) / 2 : 0
    },
    [layout]
  )

  const [carouselRef, api] = useEmblaCarousel(
    {
      direction,
      ...opts,
      align: dynamicLayout ? align : (opts?.align ?? "start"),
      axis: orientation === "horizontal" ? "x" : "y",
      dragFree: opts?.dragFree ?? layout === "uncontained",
      // Embla would jump to the item. `CarouselContent` scrolls to it instead.
      watchFocus: false,
      // Items of changing size cannot follow after the last one.
      loop: !dynamicLayout && (opts?.loop ?? false),
      ...(dynamicLayout && {
        containScroll: "trimSnaps",
        slidesToScroll: 1,
      }),
    },
    plugins
  )
  const canScrollPrev = useApiValue(api, () => api?.canScrollPrev() ?? false)
  const canScrollNext = useApiValue(api, () => api?.canScrollNext() ?? false)
  const slides = useApiValue(api, () => api?.slideNodes() ?? NO_SLIDES)

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev(reducedMotion)
  }, [api, reducedMotion])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext(reducedMotion)
  }, [api, reducedMotion])

  /** Scrolls until an item is large, or completely visible when all have the same size. */
  const showItem = React.useCallback(
    (index: number) => {
      if (!api) return
      const arrangement = arrangementRef.current
      const selected = api.selectedScrollSnap()
      if (arrangement) {
        const target = clamp(
          selected,
          index - arrangement.largeCount + 1,
          Math.min(index, arrangement.positions.length - 1)
        )
        if (target !== selected) api.scrollTo(target, reducedMotion)
        return
      }

      const view = api.rootNode().getBoundingClientRect()
      const item = api.slideNodes()[index]?.getBoundingClientRect()
      const isVisible =
        item &&
        item.left >= view.left - 1 &&
        item.right <= view.right + 1 &&
        item.top >= view.top - 1 &&
        item.bottom <= view.bottom + 1
      if (isVisible) return
      const target = api
        .internalEngine()
        .slideRegistry.findIndex((group) => group.includes(index))
      api.scrollTo(target, reducedMotion)
    },
    [api, reducedMotion]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api || !dynamicLayout || reducedMotion) return
    const container = api.containerNode()

    const paint = () => {
      if (arrangementRef.current) paintArrangement(api, arrangementRef.current)
    }
    const arrange = () => {
      const size = container.offsetWidth - ITEM_GAP
      const count = api.slideNodes().length
      const current = arrangementRef.current
      if (size <= 0 || !count) return
      if (current?.size === size && current.frames[0]?.length === count) {
        paint()
        return
      }
      const arrangement = getArrangement(dynamicLayout, size, count, itemSize)
      arrangementRef.current = arrangement
      container.style.setProperty(
        "--carousel-item-size",
        `${arrangement.largeSize + ITEM_GAP}px`
      )
      container.style.setProperty(
        "--carousel-media-size",
        `${arrangement.largeSize}px`
      )
      // Embla measures the new sizes, which runs this function again to paint them.
      api.reInit()
    }

    api.on("reInit", arrange)
    api.on("scroll", paint)
    api.on("settle", paint)
    arrange()

    return () => {
      api.off("reInit", arrange)
      api.off("scroll", paint)
      api.off("settle", paint)
      arrangementRef.current = null
      container.style.removeProperty("--carousel-item-size")
      container.style.removeProperty("--carousel-media-size")
      for (const slide of api.slideNodes()) {
        slide.style.removeProperty("--carousel-visible-size")
        slide.style.removeProperty("--carousel-visible-offset")
      }
    }
  }, [api, dynamicLayout, itemSize, reducedMotion])

  React.useEffect(() => {
    if (!api || dynamicLayout || reducedMotion) return
    const container = api.containerNode()
    const paint = () => paintParallax(api, orientation === "vertical")
    // The picture is a little larger than its item, so that it never shows a gap.
    container.style.setProperty(
      "--carousel-media-scale",
      String(1 + (2 * PARALLAX) / 100)
    )
    paint()
    api.on("reInit", paint)
    api.on("scroll", paint)
    api.on("settle", paint)

    return () => {
      api.off("reInit", paint)
      api.off("scroll", paint)
      api.off("settle", paint)
      container.style.removeProperty("--carousel-media-scale")
      for (const slide of api.slideNodes()) {
        slide.style.removeProperty("--carousel-parallax")
      }
    }
  }, [api, dynamicLayout, orientation, reducedMotion])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        layout,
        itemSize,
        orientation,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
        slides,
        showItem,
      }}
    >
      <div
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        data-layout={layout}
        style={
          {
            "--carousel-item-size": getStaticSize(layout, itemSize),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, layout, orientation, slides, showItem, ...carousel } =
    useCarousel()
  const direction = useDirection()
  const isVertical = orientation === "vertical"

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    const hasModifier =
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
    // Fields and menus inside of an item need the arrow keys themselves.
    if (
      event.defaultPrevented ||
      hasModifier ||
      target.closest("input, select, textarea, [contenteditable], [role=menu]")
    ) {
      return
    }

    const isRtl = direction === "rtl"
    const nextKey = isVertical
      ? "ArrowDown"
      : isRtl
        ? "ArrowLeft"
        : "ArrowRight"
    const prevKey = isVertical ? "ArrowUp" : isRtl ? "ArrowRight" : "ArrowLeft"

    if (event.key === nextKey || event.key === prevKey) {
      event.preventDefault()
      const step = event.key === nextKey ? 1 : -1
      let index = slides.findIndex((slide) => slide.contains(target)) + step
      while (slides[index]) {
        const element = getFocusable(slides[index]!)[0]
        if (element) {
          element.focus({ preventScroll: true })
          showItem(index)
          return
        }
        index += step
      }
      if (step === 1) carousel.scrollNext()
      else carousel.scrollPrev()
      return
    }

    if (!isVertical && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      const neighbor = getNeighbor(
        event.currentTarget,
        event.key === "ArrowDown" ? "after" : "before"
      )
      if (!neighbor) return
      event.preventDefault()
      neighbor.focus()
    }
  }

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    // An item that scrolls away under the pointer would miss the click.
    if (!target.matches(":focus-visible")) return
    const index = slides.findIndex((slide) => slide.contains(target))
    if (index !== -1) showItem(index)
  }

  return (
    // The keys and the focus belong to the items inside.
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      ref={carouselRef}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      // Browsers scroll to a focused item too, on top of what the carousel does.
      onScroll={(event) => {
        event.currentTarget.scrollLeft = 0
        event.currentTarget.scrollTop = 0
      }}
      className={cn(
        "overflow-hidden",
        layout === "full-screen" ? "h-full" : "px-4 py-2"
      )}
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex touch-pinch-zoom",
          isVertical ? "-mt-2 touch-pan-x flex-col" : "-ms-2 touch-pan-y",
          // The height includes the space that the margin takes away.
          layout === "full-screen" && "-mt-4 h-[calc(100%+1rem)]",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({
  className,
  render,
  ref,
  ...props
}: useRender.ComponentProps<"div">) {
  const { layout, orientation, slides } = useCarousel()
  const itemRef = React.useRef<HTMLDivElement>(null)
  const [index, setIndex] = React.useState(-1)

  React.useEffect(() => {
    setIndex(itemRef.current ? slides.indexOf(itemRef.current) : -1)
  }, [slides])

  return useRender({
    defaultTagName: "div",
    ref: ref ? [itemRef, ref] : itemRef,
    props: mergeProps<"div">(
      {
        role: "group",
        "aria-roledescription": "slide",
        "aria-label":
          index === -1 ? undefined : `${index + 1} of ${slides.length}`,
        className: cn(
          "min-w-0 shrink-0 grow-0 basis-(--carousel-item-size)",
          orientation === "horizontal" ? "ps-2" : "min-h-0 pt-2",
          layout === "full-screen" && "pt-4",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "carousel-item" },
  })
}

/**
 * The visible shape of an item. Pictures and videos inside fill it, and text can adapt to its
 * size with container queries, such as `@max-[7rem]:hidden`.
 */
function CarouselItemContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  const { layout, orientation } = useCarousel()

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "@container relative ms-(--carousel-visible-offset,0px) block h-full w-(--carousel-visible-size,100%) overflow-hidden rounded-(--corner-extra-large) bg-surface-container-highest text-start text-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-38 data-disabled:opacity-38 [:is(a,button)]:not-disabled:cursor-pointer [:is(a,button)]:transition-[border-radius] [:is(a,button)]:motion-spatial-fast [:is(a,button)]:state-layer [:is(a,button)]:active:rounded-(--corner-large-increased)",
          // Small items show the middle of the picture instead of a smaller one.
          "[&>:is(img,video)]:ms-[calc((100%-var(--carousel-media-size,100%))/2)] [&>:is(img,video)]:h-full [&>:is(img,video)]:w-(--carousel-media-size,100%) [&>:is(img,video)]:max-w-none [&>:is(img,video)]:scale-(--carousel-media-scale,1) [&>:is(img,video)]:object-cover",
          orientation === "horizontal"
            ? "[&>:is(img,video)]:translate-x-(--carousel-parallax,0%)"
            : "[&>:is(img,video)]:translate-y-(--carousel-parallax,0%)",
          layout === "full-screen" &&
            // The ring has no space around the item, and an outline would be below the picture.
            "rounded-none before:pointer-events-none before:absolute before:inset-1 before:z-1 before:rounded-(--corner-small) before:border-2 before:border-ring before:opacity-0 before:outline-2 before:outline-background focus-visible:outline-none focus-visible:before:opacity-100 [:is(a,button)]:active:rounded-none",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "carousel-item-content" },
  })
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn("touch-manipulation", className)}
      disabled={!canScrollPrev}
      // Otherwise the focus would get lost at the first item.
      focusableWhenDisabled
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeftIcon
        className={orientation === "vertical" ? "rotate-90" : "rtl:rotate-180"}
      />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn("touch-manipulation", className)}
      disabled={!canScrollNext}
      // Otherwise the focus would get lost at the last item.
      focusableWhenDisabled
      onClick={scrollNext}
      {...props}
    >
      <ChevronRightIcon
        className={orientation === "vertical" ? "rotate-90" : "rtl:rotate-180"}
      />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselItemContent,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
}
