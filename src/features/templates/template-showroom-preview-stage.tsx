import type { TemplateRegistryEntry } from "@/platform/templates/template-registry.types";
import {
  getFeaturedSlotElementKey,
  getTemplateShowroomDemoConfig,
} from "./template-showroom-demo-data";
import { TemplateShowroomDemoScroll } from "./template-showroom-demo-scroll";
import demoStyles from "./template-showroom-demo.module.css";

type TemplateShowroomGuidedDemoProps = {
  entry: TemplateRegistryEntry;
};

export function TemplateShowroomGuidedDemo({
  entry,
}: TemplateShowroomGuidedDemoProps) {
  const demo = getTemplateShowroomDemoConfig(entry.slug);
  const previewSrc = entry.previewAsset.runtimeReady
    ? entry.previewAsset.runtimeSrc
    : null;

  return (
    <section aria-labelledby="template-showroom-demo-title">
      <h2 id="template-showroom-demo-title" className="sr-only">
        Guided demo preview
      </h2>

      <div className={demoStyles.demoFrame}>
        <div className={demoStyles.demoBar} aria-hidden>
          <span className={demoStyles.demoDot} />
          <span className={demoStyles.demoDot} />
          <span className={demoStyles.demoDot} />
          <span className={demoStyles.demoAddr}>your-site-name.example</span>
          <span className={demoStyles.demoTag}>
            Guided demo · template at work
          </span>
        </div>

        <TemplateShowroomDemoScroll
          ariaLabel={`Guided demo scroll area for ${entry.name}`}
        >
          <div className={demoStyles.hero}>
            {previewSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element -- registry JPEG previews */
              <img
                src={previewSrc}
                alt={entry.previewAsset.alt}
                width={entry.previewAsset.width}
                height={entry.previewAsset.height}
                className={demoStyles.heroImage}
                loading="eager"
                decoding="async"
              />
            ) : null}
            <div className={demoStyles.heroOverlay}>
              <span className={demoStyles.heroPill}>{demo.heroPill}</span>
              <h3 className={demoStyles.heroHeadline}>{demo.heroHeadline}</h3>
            </div>
          </div>

          <div className={demoStyles.section}>
            <p className={demoStyles.sectionLabel}>{demo.featuredLabel}</p>
            <div className={demoStyles.slotRow}>
              {demo.featuredSlots.map((slot, index) => (
                <div
                  key={getFeaturedSlotElementKey(entry.slug, index)}
                  className={demoStyles.slot}
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>

          <div className={demoStyles.section}>
            <div className={demoStyles.textRow}>
              <div>
                <p className={demoStyles.sectionLabel}>{demo.aboutLabel}</p>
                <h4 className={demoStyles.textRowTitle}>{demo.aboutPrompt}</h4>
                <div className={demoStyles.line} aria-hidden />
                <div className={demoStyles.line} aria-hidden />
                <div
                  className={`${demoStyles.line} ${demoStyles.lineShort}`}
                  aria-hidden
                />
              </div>
              <div>
                <p className={demoStyles.sectionLabel}>{demo.inquiryLabel}</p>
                <div className={demoStyles.inquiry} aria-hidden>
                  <div className={demoStyles.field} />
                  <div className={demoStyles.field} />
                  <span className={demoStyles.send}>{demo.inquirySendLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </TemplateShowroomDemoScroll>
      </div>
    </section>
  );
}

/** @deprecated Use TemplateShowroomGuidedDemo — kept for import stability during repair */
export const TemplateShowroomPreviewStage = TemplateShowroomGuidedDemo;
