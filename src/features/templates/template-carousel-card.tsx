import Link from "next/link";
import { forwardRef } from "react";
import type { HomepageTemplateCarouselItem } from "./template-carousel-utils";

type TemplateCarouselCardProps = {
  item: HomepageTemplateCarouselItem;
  isFocused: boolean;
  onFocusRequest: () => void;
  prefersReducedMotion: boolean;
};

function ViewTemplateCue() {
  return (
    <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/35 bg-white/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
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
  HTMLDivElement,
  TemplateCarouselCardProps
>(function TemplateCarouselCard(
  { item, isFocused, onFocusRequest, prefersReducedMotion },
  ref,
) {
  const transitionClass = prefersReducedMotion
    ? ""
    : "transition-[transform,opacity,filter,box-shadow] duration-[540ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  const surfaceClass = isFocused
    ? "z-[5] scale-[1.2] opacity-100 shadow-[0_40px_110px_rgba(20,60,48,0.22),0_12px_32px_rgba(28,42,61,0.14)] saturate-100"
    : "z-[1] scale-[0.8] opacity-[0.46] saturate-[0.82] shadow-md";

  const cardShell = (
    <div
      className={`relative aspect-[4/5] w-[clamp(232px,24vw,320px)] shrink-0 overflow-hidden rounded-[22px] bg-muted ${transitionClass} ${surfaceClass}`}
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(8,22,30,0.78)] via-[rgba(8,22,30,0.3)] to-transparent"
      />
      {isFocused ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-3 px-[22px] pb-5 pt-8">
          <p className="text-lg font-semibold leading-tight tracking-tight text-white drop-shadow-sm">
            {item.name}
          </p>
          <ViewTemplateCue />
        </div>
      ) : null}
    </div>
  );

  if (isFocused) {
    return (
      <div ref={ref} className="relative shrink-0">
        <Link
          href={item.showroomPath}
          className={`group block rounded-[22px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[oklch(51%_0.13_168)] ${transitionClass}`}
          aria-label={`${item.name} template — open showroom preview`}
        >
          {cardShell}
        </Link>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={onFocusRequest}
        onFocus={onFocusRequest}
        tabIndex={0}
        className={`block rounded-[22px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[oklch(51%_0.13_168)] ${transitionClass}`}
        aria-label={`Show ${item.name} template`}
      >
        {cardShell}
      </button>
    </div>
  );
});
