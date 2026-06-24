"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { forwardRef } from "react";
import {
  CAROUSEL_CARD_MOTION_CLASS,
  CAROUSEL_CUE_MOTION_CLASS,
  CAROUSEL_CARD_EMPHASIS_MOTION_DURATION_MS,
  CAROUSEL_CARD_SCALE_MOTION_DURATION_MS,
  CAROUSEL_DESKTOP_FOCUSED_FILTER,
  CAROUSEL_DESKTOP_FOCUSED_SCALE,
  CAROUSEL_DESKTOP_CARD_HEIGHT_PX,
  CAROUSEL_DESKTOP_SIDE_FILTER,
  CAROUSEL_DESKTOP_SIDE_OPACITY,
  CAROUSEL_DESKTOP_SIDE_SCALE,
  getDesktopCarouselVisualBorderRadius,
  getDesktopCarouselTextInsets,
  CAROUSEL_EMPHASIS_MOTION_EASE_CSS,
  CAROUSEL_MOTION_EASE_CSS,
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
  desktopCardWidth?: number;
};

function ViewTemplateCue({ visible }: { visible: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 self-start rounded-full border border-white/35 bg-white/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-sm ${
        visible
          ? "translate-y-0 opacity-100 group-hover:bg-white/24"
          : "pointer-events-none translate-y-1 opacity-0"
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
    desktopCardWidth,
  },
  ref,
) {
  const router = useRouter();
  const isDesktop = layout === "desktop";

  const transitionClass = prefersReducedMotion
    ? ""
    : isDesktop
      ? ""
      : CAROUSEL_CARD_MOTION_CLASS;

  const surfaceClass = isDesktop
    ? ""
    : "z-[1] scale-100 opacity-100 saturate-100 shadow-md";

  const desktopLinkStyle = isDesktop
    ? {
        width: desktopCardWidth,
        height: CAROUSEL_DESKTOP_CARD_HEIGHT_PX,
        opacity: isFocused ? 1 : CAROUSEL_DESKTOP_SIDE_OPACITY,
        zIndex: isFocused ? 5 : 1,
        ...(prefersReducedMotion
          ? {}
          : {
              transition: `opacity ${CAROUSEL_CARD_EMPHASIS_MOTION_DURATION_MS}ms ${CAROUSEL_EMPHASIS_MOTION_EASE_CSS}`,
            }),
      }
    : undefined;

  const desktopScale = isFocused
    ? CAROUSEL_DESKTOP_FOCUSED_SCALE
    : CAROUSEL_DESKTOP_SIDE_SCALE;

  const desktopVisualStyle = isDesktop
    ? {
        transform: `scale(${desktopScale})`,
        borderRadius: `${getDesktopCarouselVisualBorderRadius(desktopScale)}px`,
        filter: isFocused
          ? CAROUSEL_DESKTOP_FOCUSED_FILTER
          : CAROUSEL_DESKTOP_SIDE_FILTER,
        boxShadow: "none",
        ...(prefersReducedMotion
          ? {}
          : {
              transition: [
                `transform ${CAROUSEL_CARD_SCALE_MOTION_DURATION_MS}ms ${CAROUSEL_MOTION_EASE_CSS}`,
                `filter ${CAROUSEL_CARD_EMPHASIS_MOTION_DURATION_MS}ms ${CAROUSEL_EMPHASIS_MOTION_EASE_CSS}`,
                `border-radius ${CAROUSEL_CARD_SCALE_MOTION_DURATION_MS}ms ${CAROUSEL_MOTION_EASE_CSS}`,
              ].join(", "),
            }),
      }
    : undefined;

  const desktopTextInsetStyle = isDesktop
    ? {
        ...getDesktopCarouselTextInsets(
          desktopCardWidth ?? 0,
          CAROUSEL_DESKTOP_CARD_HEIGHT_PX,
          desktopScale,
        ),
        ...(prefersReducedMotion
          ? {}
          : {
              transition: [
                `left ${CAROUSEL_CARD_SCALE_MOTION_DURATION_MS}ms ${CAROUSEL_MOTION_EASE_CSS}`,
                `right ${CAROUSEL_CARD_SCALE_MOTION_DURATION_MS}ms ${CAROUSEL_MOTION_EASE_CSS}`,
                `bottom ${CAROUSEL_CARD_SCALE_MOTION_DURATION_MS}ms ${CAROUSEL_MOTION_EASE_CSS}`,
              ].join(", "),
            }),
      }
    : undefined;

  const sizeClass =
    layout === "mobile"
      ? "h-full min-h-[320px] shrink-0"
      : "shrink-0";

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
        ...desktopLinkStyle,
      }}
      className={`group relative isolate block text-white no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-5 focus-visible:outline-[oklch(51%_0.13_168)] ${isDesktop ? "overflow-visible bg-transparent" : "overflow-hidden rounded-[22px] bg-muted"} ${sizeClass} ${transitionClass} ${surfaceClass} ${
        !isFocused && isTabReachable ? "focus-visible:opacity-85" : ""
      }`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 origin-center overflow-hidden ${isDesktop ? "" : "rounded-[22px]"}`}
        style={desktopVisualStyle}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static public JPEG previews with explicit dimensions */}
        <img
          src={item.previewSrc}
          alt=""
          width={item.previewWidth}
          height={item.previewHeight}
          loading={isFocused ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(8,22,30,0.78)] via-[rgba(8,22,30,0.30)_26%] to-transparent" />
      </div>
      <div
        className={`pointer-events-none absolute z-[2] flex flex-col gap-3 px-[22px] pb-5 pt-8 ${
          isDesktop ? "" : "inset-x-0 bottom-0"
        }`}
        style={desktopTextInsetStyle}
      >
        <p className="text-lg font-semibold leading-tight tracking-tight text-white drop-shadow-sm">
          {item.name}
        </p>
        <ViewTemplateCue visible={isFocused} />
      </div>
    </Link>
  );
});
