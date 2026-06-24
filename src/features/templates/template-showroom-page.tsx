import Link from "next/link";
import { Container } from "@atlasfront/core/components/layout/container";
import type { TemplateRegistryEntry } from "@/platform/templates/template-registry.types";
import { getTemplateShowroomDemoConfig } from "./template-showroom-demo-data";
import { TemplateShowroomGuidedDemo } from "./template-showroom-preview-stage";
import styles from "./template-showroom.module.css";

type TemplateShowroomPageProps = {
  entry: TemplateRegistryEntry;
};

export function TemplateShowroomPage({ entry }: TemplateShowroomPageProps) {
  const demo = getTemplateShowroomDemoConfig(entry.slug);

  return (
    <Container size="marketing" className="py-10 sm:py-14">
      <article className={styles.showroom}>
        <header className={styles.showHead}>
          <div>
            <p className={styles.crumb}>
              Templates / <span className={styles.crumbStrong}>{entry.name}</span>
            </p>
            <h1 className={styles.showTitle}>{entry.name}</h1>
            <p className={styles.showSummary}>{entry.summary}</p>
            <p className={styles.showDisclaimer}>
              This is a guided demo—not a finished site, hosted website, or live
              business tool. Placeholders are prompts for your own copy and media.
            </p>
          </div>
          <div className={styles.showActions}>
            <Link href="/templates" className={styles.btnGhost}>
              All templates
            </Link>
            <Link href={entry.useTemplatePath} className={styles.btnPrimary}>
              Use this template
              <span aria-hidden>→</span>
            </Link>
          </div>
        </header>

        <TemplateShowroomGuidedDemo entry={entry} />

        <div className={styles.notesGrid}>
          <div className={styles.note}>
            <h2 className={styles.noteTitle}>
              <span className={styles.noteIndex}>E</span>
              What &ldquo;medium-depth&rdquo; means
            </h2>
            <ul className={styles.noteList}>
              <li>
                Real hero image from the template matrix plus labeled, honest
                placeholder sections—enough to feel the template working.
              </li>
              <li>
                Placeholders read as prompts, never as finished fake content or
                proof.
              </li>
              <li>
                The demo is chrome-framed and tagged &ldquo;Guided demo · template
                at work&rdquo; so it is not mistaken for a live published site.
              </li>
            </ul>
          </div>
          <div className={styles.note}>
            <h2 className={styles.noteTitle}>
              <span className={styles.noteIndex}>F</span>
              The one action
            </h2>
            <ul className={styles.noteList}>
              <li>
                <strong>Use this template</strong> is the single primary action—it
                opens setup with this template preselected.
              </li>
              <li>
                <strong>All templates</strong> returns to the gallery. No competing
                checkout, booking, or sign-up claims.
              </li>
              <li>
                Daymark does not publish or host your final website for visitors.
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.rhythm}>
          <h2 className={styles.rhythmTitle}>Section rhythm for {entry.name}</h2>
          <ol className={styles.rhythmSteps}>
            {demo.rhythmSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className={`${styles.note} ${styles.noteWarn}`}>
          <h2 className={styles.noteTitle}>
            <span className={styles.noteIndex}>!</span>
            Do not invent
          </h2>
          <ul className={styles.noList}>
            <li>
              Testimonials, reviews, ratings, awards, client logos, or follower
              counts.
            </li>
            <li>
              Checkout, cart, prices, booking, reservations, maps, addresses, or
              hours as real data.
            </li>
            <li>
              Hosting claims, AI generation, analytics, automations, or CMS
              behavior beyond what Daymark honestly offers today.
            </li>
            <li>
              Any claim that this demo or a /sites preview is a finished, published,
              hosted public business.
            </li>
          </ul>
        </div>
      </article>
    </Container>
  );
}
