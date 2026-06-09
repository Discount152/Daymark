import { NextStepsSection } from "@atlasfront/core/components/sections/next-steps-section";
import { PlannedModulesSection } from "@atlasfront/core/components/sections/planned-modules-section";
import { PrinciplesSection } from "@atlasfront/core/components/sections/principles-section";
import { HeroSection } from "@atlasfront/core/components/sections/hero-section";
import { featuresConfig } from "@/config/features.config";
import { homeContent } from "@/content/pages/home.content";
import { getServices } from "@/features/services/data/get-services";

const moduleLabels: Record<keyof typeof featuresConfig, string> = {
  services: "Services",
  gallery: "Gallery",
  faq: "FAQ",
  testimonials: "Testimonials",
  team: "Team",
  contact: "Contact",
  blog: "Blog",
  booking: "Booking",
  commerce: "Commerce",
  admin: "Admin / backoffice",
};

function getModuleLists() {
  const entries = Object.entries(featuresConfig) as [
    keyof typeof featuresConfig,
    boolean,
  ][];

  return {
    activeModules: entries
      .filter(([, enabled]) => enabled)
      .map(([key]) => ({ label: moduleLabels[key] })),
    reservedModules: entries
      .filter(([, enabled]) => !enabled)
      .map(([key]) => ({ label: moduleLabels[key] })),
  };
}

export default function HomePage() {
  const sampleServices = getServices().slice(0, 2);
  const { activeModules, reservedModules } = getModuleLists();

  return (
    <div className="flex flex-col">
      <HeroSection
        eyebrow={homeContent.hero.eyebrow}
        title={homeContent.hero.title}
        description={homeContent.hero.subtitle}
      />
      <PrinciplesSection
        title={homeContent.principles.title}
        items={homeContent.principles.items}
      />
      <PlannedModulesSection
        title={homeContent.plannedModules.title}
        description={homeContent.plannedModules.description}
        activeModules={activeModules}
        reservedModules={reservedModules}
        sampleServices={sampleServices.map((service) => ({
          slug: service.slug,
          title: service.title,
        }))}
      />
      <NextStepsSection
        title={homeContent.nextSteps.title}
        body={homeContent.nextSteps.body}
      />
    </div>
  );
}
