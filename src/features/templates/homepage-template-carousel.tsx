"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Container } from "@atlasfront/core/components/layout/container";
import { TemplateCarouselCard } from "./template-carousel-card";
import {
  applyCarouselTrackTranslate,
  CAROUSEL_DESKTOP_BREAKPOINT_PX,
  CAROUSEL_DESKTOP_BELT_MOTION_CLASS,
  CAROUSEL_MOBILE_BELT_MOTION_CLASS,
  clampCarouselIndex,
  getCarouselTranslateX,
  getDefaultCarouselFocusIndex,
  getMobileCarouselTranslateX,
  isCarouselCardTabReachable,
  isHorizontalSwipeIntent,
  resolveCarouselSwipeGesture,
  shouldStartCarouselPointerDrag,
  stepCarouselIndex,
  type HomepageTemplateCarouselItem,
} from "./template-carousel-utils";

type HomepageTemplateCarouselProps = {
  id?: string;
  kicker: string;
  title: string;
  description: string;
  items: HomepageTemplateCarouselItem[];
};

type DragState = {
  x: number;
  y: number;
  baseX: number;
  didSwipe: boolean;
};

function CarouselChevron({
  direction,
  size = "md",
}: {
  direction: "previous" | "next";
  size?: "md" | "sm";
}) {
  const iconClass = size === "sm" ? "size-5" : "size-6";

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={iconClass}
    >
      {direction === "previous" ? (
        <path d="M15 6l-6 6 6 6" />
      ) : (
        <path d="M9 6l6 6-6 6" />
      )}
    </svg>
  );
}

function CarouselArrow({
  direction,
  disabled,
  onClick,
  size = "md",
}: {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
  size?: "md" | "sm";
}) {
  const label =
    direction === "previous" ? "Show previous template" : "Show next template";
  const sizeClass = size === "sm" ? "size-[46px]" : "size-[58px]";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`relative z-[6] grid ${sizeClass} shrink-0 place-items-center rounded-full border border-border/80 bg-background/90 text-foreground shadow-[0_10px_30px_rgba(28,42,61,0.14)] backdrop-blur-[10px] transition enabled:hover:-translate-y-0.5 enabled:hover:scale-[1.04] enabled:hover:border-transparent enabled:hover:bg-primary enabled:hover:text-primary-foreground enabled:hover:shadow-[0_16px_38px_rgba(20,60,48,0.30)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[oklch(51%_0.13_168)] enabled:active:translate-y-0 enabled:active:scale-[0.97] disabled:cursor-default disabled:opacity-[0.34] disabled:shadow-none motion-reduce:transition-none motion-reduce:enabled:hover:translate-y-0 motion-reduce:enabled:hover:scale-100`}
    >
      <CarouselChevron direction={direction} size={size} />
    </button>
  );
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

function useMobileCarouselLayout() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      `(max-width: ${CAROUSEL_DESKTOP_BREAKPOINT_PX - 1}px)`,
    );
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isMobile;
}

type CarouselControlsProps = {
  focusIndex: number;
  itemCount: number;
  focusedName: string;
  onPrevious: () => void;
  onNext: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
  isAtStart: boolean;
  isAtEnd: boolean;
};

function DesktopCarouselBelt({
  items,
  focusIndex,
  setFocusIndex,
  prefersReducedMotion,
  controls,
}: {
  items: HomepageTemplateCarouselItem[];
  focusIndex: number;
  setFocusIndex: (index: number) => void;
  prefersReducedMotion: boolean;
  controls: CarouselControlsProps;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const dragStartRef = useRef<DragState>({
    x: 0,
    y: 0,
    baseX: 0,
    didSwipe: false,
  });
  const draggingRef = useRef(false);
  const suppressNextClickRef = useRef(false);
  const hasCenteredRef = useRef(false);
  const baseXRef = useRef(0);
  const viewportWidthRef = useRef(0);
  const focusIndexRef = useRef(focusIndex);
  const [isTrackReady, setIsTrackReady] = useState(false);
  /** Visual role lags logical focus so scale/opacity do not jump before the belt glides. */
  const [visualFocusIndex, setVisualFocusIndex] = useState(focusIndex);

  useEffect(() => {
    focusIndexRef.current = focusIndex;
  }, [focusIndex]);

  const syncVisualFocus = useCallback(() => {
    setVisualFocusIndex(focusIndexRef.current);
  }, []);

  const centerTrack = useCallback(
    (animate: boolean) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const activeCard = cardRefs.current[focusIndex];
      if (!viewport || !track || !activeCard) {
        return;
      }

      const nextX = getCarouselTranslateX(
        viewport.clientWidth,
        activeCard.offsetLeft,
        activeCard.offsetWidth,
      );

      baseXRef.current = nextX;

      const shouldAnimate =
        animate !== false && hasCenteredRef.current && !prefersReducedMotion;

      applyCarouselTrackTranslate(track, nextX, shouldAnimate);
      hasCenteredRef.current = true;
      setIsTrackReady(true);

      if (!shouldAnimate || prefersReducedMotion) {
        syncVisualFocus();
      }
    },
    [focusIndex, prefersReducedMotion, syncVisualFocus],
  );

  useLayoutEffect(() => {
    centerTrack(true);
  }, [focusIndex, items.length, centerTrack]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion) {
      return;
    }

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== track || event.propertyName !== "transform") {
        return;
      }

      syncVisualFocus();
    };

    track.addEventListener("transitionend", handleTransitionEnd);
    return () => track.removeEventListener("transitionend", handleTransitionEnd);
  }, [prefersReducedMotion, syncVisualFocus]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }

      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth === viewportWidthRef.current) {
        return;
      }

      viewportWidthRef.current = nextWidth;
      centerTrack(false);
    });
    viewportWidthRef.current = Math.round(viewport.clientWidth);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [centerTrack]);

  const goToIndex = useCallback(
    (index: number) => {
      setFocusIndex(clampCarouselIndex(index, items.length));
    },
    [items.length, setFocusIndex],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!shouldStartCarouselPointerDrag(event.nativeEvent)) {
        return;
      }

      draggingRef.current = true;
      dragStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        baseX: baseXRef.current,
        didSwipe: false,
      };

      const track = trackRef.current;
      if (track) {
        track.style.transition = "none";
      }

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* pointer capture may fail in some browsers */
      }
    },
    [],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) {
        return;
      }

      const dx = event.clientX - dragStartRef.current.x;
      const dy = event.clientY - dragStartRef.current.y;

      if (
        !dragStartRef.current.didSwipe &&
        isHorizontalSwipeIntent(dx, dy)
      ) {
        dragStartRef.current.didSwipe = true;
      }

      if (dragStartRef.current.didSwipe) {
        const track = trackRef.current;
        if (track) {
          track.style.transform = `translateX(${dragStartRef.current.baseX + dx}px)`;
        }
      }
    },
    [],
  );

  const finishSwipe = useCallback(
    (clientX: number, clientY: number) => {
      if (!draggingRef.current) {
        return;
      }

      draggingRef.current = false;
      const track = trackRef.current;
      if (track) {
        track.style.transition = prefersReducedMotion ? "none" : "";
      }

      const dx = clientX - dragStartRef.current.x;
      const dy = clientY - dragStartRef.current.y;
      const didSwipe = dragStartRef.current.didSwipe;
      dragStartRef.current.didSwipe = false;

      const { swipeDelta, suppressNextClick } = resolveCarouselSwipeGesture(
        dx,
        dy,
        didSwipe,
      );
      suppressNextClickRef.current = suppressNextClick;

      if (swipeDelta !== 0) {
        goToIndex(focusIndex + swipeDelta);
        return;
      }

      centerTrack(!prefersReducedMotion);
    },
    [focusIndex, goToIndex, prefersReducedMotion, centerTrack],
  );

  const handleClickCapture = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!suppressNextClickRef.current) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      suppressNextClickRef.current = false;
    },
    [],
  );

  return (
    <div
      className="relative mx-auto w-full"
      role="group"
      aria-roledescription="carousel"
      aria-label="Template starting points"
      tabIndex={0}
      onKeyDown={controls.onKeyDown}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-[18px] pb-[22px] pt-[34px]">
        <CarouselArrow
          direction="previous"
          disabled={controls.isAtStart}
          onClick={controls.onPrevious}
        />

        <div
          ref={viewportRef}
          className="relative overflow-hidden touch-pan-y pb-[46px] pt-10 [mask-image:linear-gradient(90deg,transparent,black_9%,black_91%,transparent)]"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => finishSwipe(event.clientX, event.clientY)}
          onPointerCancel={(event) => finishSwipe(event.clientX, event.clientY)}
          onClickCapture={handleClickCapture}
        >
          <div
            ref={trackRef}
            className={`flex w-max items-center gap-[30px] will-change-transform motion-reduce:transition-none ${
              isTrackReady ? "opacity-100" : "opacity-0"
            } ${
              prefersReducedMotion ? "" : CAROUSEL_DESKTOP_BELT_MOTION_CLASS
            }`}
          >
            {items.map((item, index) => (
              <TemplateCarouselCard
                key={item.slug}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                item={item}
                isFocused={index === visualFocusIndex}
                isTabReachable={isCarouselCardTabReachable(index, focusIndex)}
                onRecenter={() => goToIndex(index)}
                prefersReducedMotion={prefersReducedMotion}
                layout="desktop"
              />
            ))}
          </div>
        </div>

        <CarouselArrow
          direction="next"
          disabled={controls.isAtEnd}
          onClick={controls.onNext}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        Template {controls.focusIndex + 1} of {controls.itemCount}:{" "}
        {controls.focusedName} focused
      </p>
    </div>
  );
}

function MobileCarouselBelt({
  items,
  focusIndex,
  setFocusIndex,
  prefersReducedMotion,
  controls,
}: {
  items: HomepageTemplateCarouselItem[];
  focusIndex: number;
  setFocusIndex: (index: number) => void;
  prefersReducedMotion: boolean;
  controls: CarouselControlsProps;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<DragState>({
    x: 0,
    y: 0,
    baseX: 0,
    didSwipe: false,
  });
  const draggingRef = useRef(false);
  const suppressNextClickRef = useRef(false);
  const hasCenteredRef = useRef(false);
  const baseXRef = useRef(0);
  const viewportWidthRef = useRef(0);
  const [cardWidth, setCardWidth] = useState(0);

  const moveTrack = useCallback(
    (animate: boolean) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) {
        return;
      }

      const width = viewport.clientWidth;
      setCardWidth(width);
      const nextX = getMobileCarouselTranslateX(focusIndex, width);
      baseXRef.current = nextX;

      const shouldAnimate =
        animate !== false && hasCenteredRef.current && !prefersReducedMotion;

      applyCarouselTrackTranslate(track, nextX, shouldAnimate);
      hasCenteredRef.current = true;
    },
    [focusIndex, prefersReducedMotion],
  );

  useLayoutEffect(() => {
    moveTrack(true);
  }, [focusIndex, items.length, moveTrack]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }

      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth === viewportWidthRef.current) {
        return;
      }

      viewportWidthRef.current = nextWidth;
      moveTrack(false);
    });
    viewportWidthRef.current = Math.round(viewport.clientWidth);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [moveTrack]);

  const goToIndex = useCallback(
    (index: number) => {
      setFocusIndex(clampCarouselIndex(index, items.length));
    },
    [items.length, setFocusIndex],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!shouldStartCarouselPointerDrag(event.nativeEvent)) {
        return;
      }

      draggingRef.current = true;
      dragStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        baseX: baseXRef.current,
        didSwipe: false,
      };

      const track = trackRef.current;
      if (track) {
        track.style.transition = "none";
      }

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* pointer capture may fail in some browsers */
      }
    },
    [],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) {
        return;
      }

      const dx = event.clientX - dragStartRef.current.x;
      const dy = event.clientY - dragStartRef.current.y;

      if (
        !dragStartRef.current.didSwipe &&
        isHorizontalSwipeIntent(dx, dy)
      ) {
        dragStartRef.current.didSwipe = true;
      }

      if (dragStartRef.current.didSwipe) {
        const track = trackRef.current;
        if (track) {
          track.style.transform = `translateX(${dragStartRef.current.baseX + dx}px)`;
        }
      }
    },
    [],
  );

  const finishSwipe = useCallback(
    (clientX: number, clientY: number) => {
      if (!draggingRef.current) {
        return;
      }

      draggingRef.current = false;
      const track = trackRef.current;
      if (track) {
        track.style.transition = prefersReducedMotion ? "none" : "";
      }

      const dx = clientX - dragStartRef.current.x;
      const dy = clientY - dragStartRef.current.y;
      const didSwipe = dragStartRef.current.didSwipe;
      dragStartRef.current.didSwipe = false;

      const { swipeDelta, suppressNextClick } = resolveCarouselSwipeGesture(
        dx,
        dy,
        didSwipe,
      );
      suppressNextClickRef.current = suppressNextClick;

      if (swipeDelta !== 0) {
        goToIndex(focusIndex + swipeDelta);
        return;
      }

      moveTrack(!prefersReducedMotion);
    },
    [focusIndex, goToIndex, prefersReducedMotion, moveTrack],
  );

  const handleClickCapture = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!suppressNextClickRef.current) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      suppressNextClickRef.current = false;
    },
    [],
  );

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Template starting points"
      tabIndex={0}
      onKeyDown={controls.onKeyDown}
      className="space-y-4 px-2"
    >
      <div
        ref={viewportRef}
        className="relative min-h-[320px] overflow-hidden rounded-[22px] touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => finishSwipe(event.clientX, event.clientY)}
        onPointerCancel={(event) => finishSwipe(event.clientX, event.clientY)}
        onClickCapture={handleClickCapture}
      >
        <div
          ref={trackRef}
          className={`flex h-full min-h-[320px] items-stretch gap-4 will-change-transform ${
            prefersReducedMotion ? "" : CAROUSEL_MOBILE_BELT_MOTION_CLASS
          }`}
        >
          {items.map((item, index) => (
            <TemplateCarouselCard
              key={item.slug}
              item={item}
              isFocused={index === focusIndex}
              isTabReachable={index === focusIndex}
              onRecenter={() => goToIndex(index)}
              prefersReducedMotion={prefersReducedMotion}
              layout="mobile"
              mobileCardWidth={cardWidth || undefined}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-14 pb-2">
        <CarouselArrow
          direction="previous"
          disabled={controls.isAtStart}
          onClick={controls.onPrevious}
          size="sm"
        />
        <CarouselArrow
          direction="next"
          disabled={controls.isAtEnd}
          onClick={controls.onNext}
          size="sm"
        />
      </div>

      <p className="sr-only" aria-live="polite">
        Template {controls.focusIndex + 1} of {controls.itemCount}:{" "}
        {controls.focusedName} focused
      </p>
    </div>
  );
}

export function HomepageTemplateCarousel({
  id = "template-showcase",
  kicker,
  title,
  description,
  items,
}: HomepageTemplateCarouselProps) {
  const defaultFocusIndex = getDefaultCarouselFocusIndex(items);
  const [focusIndex, setFocusIndex] = useState(defaultFocusIndex);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useMobileCarouselLayout();

  const isAtStart = focusIndex <= 0;
  const isAtEnd = focusIndex >= items.length - 1;
  const focusedItem = items[focusIndex];

  const showPrevious = useCallback(() => {
    setFocusIndex((current) => stepCarouselIndex(current, -1, items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setFocusIndex((current) => stepCarouselIndex(current, 1, items.length));
  }, [items.length]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowLeft" && !isAtStart) {
        event.preventDefault();
        showPrevious();
      }

      if (event.key === "ArrowRight" && !isAtEnd) {
        event.preventDefault();
        showNext();
      }
    },
    [isAtEnd, isAtStart, showNext, showPrevious],
  );

  if (items.length === 0 || !focusedItem) {
    return null;
  }

  const controls: CarouselControlsProps = {
    focusIndex,
    itemCount: items.length,
    focusedName: focusedItem.name,
    onPrevious: showPrevious,
    onNext: showNext,
    onKeyDown: handleKeyDown,
    isAtStart,
    isAtEnd,
  };

  return (
    <section
      id={id}
      className="af-marketing-section-tight border-b border-border bg-background py-12 sm:py-16"
      aria-labelledby={`${id}-title`}
    >
      <Container size="marketing" className="space-y-4">
        <p className="af-marketing-kicker">{kicker}</p>
        <h2
          id={`${id}-title`}
          className="af-marketing-display-flow max-w-[18ch] text-balance font-semibold text-foreground"
        >
          {title}
        </h2>
        <p className="af-marketing-section-copy max-w-3xl text-muted-foreground">
          {description}
        </p>
      </Container>

      <div
        className="mx-auto mt-8 w-[min(1180px,calc(100%-2rem))]"
        data-carousel-stage-root
      >
        {isMobile ? (
          <MobileCarouselBelt
            items={items}
            focusIndex={focusIndex}
            setFocusIndex={setFocusIndex}
            prefersReducedMotion={prefersReducedMotion}
            controls={controls}
          />
        ) : (
          <DesktopCarouselBelt
            items={items}
            focusIndex={focusIndex}
            setFocusIndex={setFocusIndex}
            prefersReducedMotion={prefersReducedMotion}
            controls={controls}
          />
        )}
      </div>
    </section>
  );
}
