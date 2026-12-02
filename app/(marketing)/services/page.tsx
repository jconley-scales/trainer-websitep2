import type { Metadata } from "next";
import { ConsultCta } from "@/components/marketing/ConsultCta";
import { HealthNote } from "@/components/marketing/HealthNote";
import { PageHeader } from "@/components/marketing/PageHeader";
import { ServicesSection } from "@/components/marketing/ServicesSection";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Personal training for older adults with ${SITE.trainer}: senior strength training, balance and fall prevention, in-home sessions across Chittenden County, Vermont, and live virtual training.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Training services" lead={SITE.servicesIntro} />
      <ServicesSection page />
      <div className="wrap health-note-band">
        <HealthNote />
      </div>
      <ConsultCta />
    </>
  );
}
