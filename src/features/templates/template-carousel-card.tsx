"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { forwardRef } from "react";
import {
  buildCarouselDesktopSlotTransform,
  CAROUSEL_CUE_MOTION_CLASS,
  CAROUSEL_DESKTOP_SLOT_MOTION_CLASS,
  CAROUSEL_DESKTOP_SLOT_STYLES,
  type CarouselDesktopSlotKey,
  type HomepageTemplateCarouselItem,
} from "./template-carousel-utils";

type TemplateCarouselCardProps = {
  item: HomepageTemplateCarouselItem;
  isFocused: boolean;
  isTabReachable: boolean;
  onRecenter: () => void;
  prefersReducedMotion: boolean;
  layout: "desktop" | "mobile";
  mobileCardWidth?: number;
  /** When set, desktop card uses slot-based absolute positioning instead of flex belt sizing. */
  desktopSlotKey?: CarouselDesktopSlotKey;
};

function ViewTemplateCue({ visible }: { visible: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 self-start rounded-full border border-white/35 bg-white/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-sm ${
        visible
          ? "opacity-100 translate-y-0 group-hover:bg-white/24"
          : "opacity-0 translate-y-1.5 pointer-events-none"
      } ${CAROUSEL_CUE_MOTION_CLASS}`}
    >
      View template
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="size-3.5"
      >
        <path d="M5 12h13M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export const TemplateCarouselCard = forwardRef<
  HTMLAnchorElement,
  TemplateCarouselCardProps
>(function TemplateCarouselCard(
  {
    item,
    isFocused,
    isTabReachable,
    onRecenter,
    prefersReducedMotion,
    layout,
    mobileCardWidth,
    desktopSlotKey,
  },
  ref,
) {
  const router = useRouter();
  const isDesktopSlot = layout === "desktop" && desktopSlotKey !== undefined;
  const slotStyle = isDesktopSlot
    ? CAROUSEL_DESKTOP_SLOT_STYLES[desktopSlotKey]
    : null;

  const transitionClass = prefersReducedMotion
    ? ""
    : isDesktopSlot
      ? CAROUSEL_DESKTOP_SLOT_MOTION_CLASS
      : "transition-[transform,opacity,filter,box-shadow] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  const desktopSurfaceClass =
    layout === "desktop" && !isDesktopSlot
      ? isFocused
        ? "z-[5] scale-[1.2] opacity-100 shadow-[0_40px_110px_rgba(20,60,48,0.22),0_12px_32px_rgba(28,42,61,0.14)] saturate-100 motion-reduce:hover:scale-[1.2] hover:scale-[1.225]"
        : "z-[1] scale-[0.8] opacity-[0.46] saturate-[0.82] shadow-md"
      : layout === "desktop" && isDesktopSlot
        ? (slotStyle?.shadowClass ?? "")
        : "z-[1] scale-100 opacity-100 saturate-100 shadow-md";

  const sizeClass =
    layout === "mobile"
      ? "h-full min-h-[320px] shrink-0"
      : isDesktopSlot
        ? "absolute left-1/2 top-1/2 aspect-[4/5] w-[clamp(232px,24vw,320px)]"
        : "aspect-[4/5] w-[clamp(232px,24vw,320px)] shrink-0";

  const slotInlineStyle =
    isDesktopSlot && slotStyle
      ? {
          transform: buildCarouselDesktopSlotTransform(desktopSlotKey),
          opacity: slotStyle.opacity,
          zIndex: slotStyle.zIndex,
          filter: `saturate(${slotStyle.saturate})`,
          pointerEvents:
            desktopSlotKey === "hidden" ? ("none" as const) : undefined,
        }
      : undefined;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isFocused) {
      event.preventDefault();
      onRecenter();
      return;
    }

    event.preventDefault();
    router.push(item.showroomPath);
  };

  return (
    <Link
      ref={ref}
      href={item.showroomPath}
      onClick={handleClick}
      tabIndex={isTabReachable ? 0 : -1}
      aria-hidden={isTabReachable ? undefined : true}
      aria-label={`${item.name} template — open showroom preview`}
      style={{
        ...(layout === "mobile" && mobileCardWidth
          ? { width: mobileCardWidth }
          : undefined),
        ...slotInlineStyle,
      }}
      className={`group relative isolate block origin-center overflow-hidden rounded-[22px] bg-muted text-white no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-5 focus-visible:outline-[oklch(51%_0.13_168)] ${sizeClass} ${transitionClass} ${desktopSurfaceClass} ${
        !isFocused && isTabReachable ? "focus-visible:opacity-85" : ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static public JPEG previews with explicit dimensions */}
      <img
        src={item.previewSrc}
        alt={item.previewAlt}
        width={item.previewWidth}
        height={item.previewHeight}
        loading={isFocused ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(8,22,30,0.78)] via-[rgba(8,22,30,0.30)_26%] to-transparent"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-3 px-[22px] pb-5 pt-8">
        <p className="text-lg font-semibold leading-tight tracking-tight text-white drop-shadow-sm">
          {item.name}
        </p>
        <ViewTemplateCue visible={isFocused} />
      </div>
    </Link>
  );
});
