"use client";

import type { ReactNode } from "react";
import { handleGuidedDemoScrollKeyDown } from "./template-showroom-demo-scroll-keyboard";
import demoStyles from "./template-showroom-demo.module.css";

type TemplateShowroomDemoScrollProps = {
  ariaLabel: string;
  children: ReactNode;
};

export function TemplateShowroomDemoScroll({
  ariaLabel,
  children,
}: TemplateShowroomDemoScrollProps) {
  return (
    <div
      className={demoStyles.demoScroll}
      tabIndex={0}
      role="region"
      aria-label={ariaLabel}
      onKeyDown={handleGuidedDemoScrollKeyDown}
    >
      {children}
    </div>
  );
}
