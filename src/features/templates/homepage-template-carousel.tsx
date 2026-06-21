"use client";

import { useCallback, useMemo, useState } from "react";
import { Container } from "@atlasfront/core/components/layout/container";
import { TemplateCarouselCard } from "./template-carousel-card";
import {
  getCarouselWindow,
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
      className={`absolute top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition hover:border-foreground/30 hover:bg-background motion-reduce:transition-none ${
        direction === "previous" ? "left-0" : "right-0"
      }`}
    >
      <span aria-hidden className="text-lg leading-none">
        {direction === "previous" ? "←" : "→"}
      </span>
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
  const window = useMemo(
    () => getCarouselWindow(items, focusIndex),
    [items, focusIndex],
  );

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

  if (!window || items.length === 0) {
    return null;
  }

  const cards = [
    { item: window.previous, position: "left" as const, index: window.previousIndex },
    { item: window.current, position: "center" as const, index: window.currentIndex },
    { item: window.next, position: "right" as const, index: window.nextIndex },
  ];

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

        <div className="relative px-12 sm:px-14 lg:px-16">
          <CarouselArrow direction="previous" onClick={showPrevious} />
          <CarouselArrow
            direction="next"
            onClick={showNext}
          />

          <p className="sr-only" aria-live="polite">
            Focused template: {window.current.name}
          </p>

          <div className="hidden items-stretch gap-4 sm:grid sm:grid-cols-3 sm:gap-5">
            {cards.map(({ item, position, index }) => (
              <TemplateCarouselCard
                key={`${item.slug}-${position}`}
                item={item}
                position={position}
                isFocused={index === window.currentIndex}
              />
            ))}
          </div>

          <div className="sm:hidden">
            <TemplateCarouselCard
              item={window.current}
              position="center"
              isFocused
            />
          </div>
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
