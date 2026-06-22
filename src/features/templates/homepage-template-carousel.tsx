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
  getCarouselTranslateX,
  getHorizontalSwipeDelta,
  isHorizontalSwipeIntent,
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

function CarouselChevron({
  direction,
}: {
  direction: "previous" | "next";
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-6"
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
  onClick,
}: {
  direction: "previous" | "next";
  onClick: () => void;
}) {
  const label =
    direction === "previous" ? "Show previous template" : "Show next template";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative z-[6] flex size-[58px] shrink-0 items-center justify-center rounded-full border border-border/80 bg-background/90 text-foreground shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:scale-[1.04] hover:border-transparent hover:bg-foreground hover:text-background hover:shadow-lg focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[oklch(51%_0.13_168)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100"
    >
      <CarouselChevron direction={direction} />
    </button>
  );
}

export function HomepageTemplateCarousel({
  id = "template-showcase",
  kicker,
  title,
  description,
  items,
}: HomepageTemplateCarouselProps) {
  const [focusIndex, setFocusIndex] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dragStartRef = useRef({ x: 0, y: 0, baseX: 0, didSwipe: false });
  const draggingRef = useRef(false);

  const recenterTrack = useCallback(
    (animate: boolean) => {
      const viewport = viewportRef.current;
      const card = cardRefs.current[focusIndex];
      if (!viewport || !card) {
        return;
      }

      const nextX = getCarouselTranslateX(
        viewport.clientWidth,
        card.offsetLeft,
        card.offsetWidth,
      );

      if (!animate || prefersReducedMotion) {
        const track = trackRef.current;
        if (track) {
          track.style.transition = "none";
        }
        setTranslateX(nextX);
        requestAnimationFrame(() => {
          if (track) {
            track.style.transition = "";
          }
        });
        return;
      }

      setTranslateX(nextX);
    },
    [focusIndex, prefersReducedMotion],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    recenterTrack(true);
  }, [focusIndex, items.length, recenterTrack]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const observer = new ResizeObserver(() => {
      recenterTrack(false);
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [recenterTrack]);

  const showPrevious = useCallback(() => {
    setFocusIndex((current) => stepCarouselIndex(current, -1, items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setFocusIndex((current) => stepCarouselIndex(current, 1, items.length));
  }, [items.length]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    },
    [showNext, showPrevious],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      draggingRef.current = true;
      dragStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        baseX: translateX,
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
    [translateX],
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
        setTranslateX(dragStartRef.current.baseX + dx);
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
      const swipeDelta = dragStartRef.current.didSwipe
        ? getHorizontalSwipeDelta(dx, dy)
        : 0;

      if (swipeDelta !== 0) {
        setFocusIndex((current) =>
          stepCarouselIndex(current, swipeDelta, items.length),
        );
        return;
      }

      recenterTrack(!prefersReducedMotion);
    },
    [items.length, prefersReducedMotion, recenterTrack],
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      finishSwipe(event.clientX, event.clientY);
    },
    [finishSwipe],
  );

  const handlePointerCancel = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      finishSwipe(event.clientX, event.clientY);
    },
    [finishSwipe],
  );

  const handleClickCapture = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (dragStartRef.current.didSwipe) {
        event.preventDefault();
        event.stopPropagation();
        dragStartRef.current.didSwipe = false;
      }
    },
    [],
  );

  if (items.length === 0) {
    return null;
  }

  const focusedItem = items[focusIndex];

  return (
    <section
      id={id}
      className="af-marketing-section-tight border-b border-border bg-background py-12 sm:py-16"
      aria-labelledby={`${id}-title`}
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <Container size="marketing" className="space-y-8">
        <div className="space-y-4">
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
        </div>

        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2 sm:gap-3 sm:px-4"
          role="group"
          aria-label="Template starting points"
        >
          <CarouselArrow direction="previous" onClick={showPrevious} />

          <div
            ref={viewportRef}
            className="relative overflow-hidden py-8 touch-pan-y [mask-image:linear-gradient(90deg,transparent,black_9%,black_91%,transparent)]"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onClickCapture={handleClickCapture}
          >
            <p className="sr-only" aria-live="polite">
              Template {focusIndex + 1} of {items.length}: {focusedItem.name}{" "}
              focused
            </p>

            <div
              ref={trackRef}
              className={`flex w-max items-center gap-[30px] will-change-transform ${
                prefersReducedMotion
                  ? ""
                  : "transition-transform duration-[540ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
              style={{ transform: `translateX(${translateX}px)` }}
            >
              {items.map((item, index) => (
                <TemplateCarouselCard
                  key={item.slug}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  item={item}
                  isFocused={index === focusIndex}
                  onFocusRequest={() => setFocusIndex(index)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>

          <CarouselArrow direction="next" onClick={showNext} />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Preview a starter direction in the showroom, then customize and
          generate your export when ready—Daymark does not host your final
          website.
        </p>
      </Container>
    </section>
  );
}
