import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConsultCta } from "@/components/marketing/ConsultCta";
import { HealthNote } from "@/components/marketing/HealthNote";
import { PageHeader } from "@/components/marketing/PageHeader";
import { SERVICE_PHOTOS } from "@/lib/photos";
import { SITE } from "@/lib/site";

export type ServiceSlug = (typeof SITE.services)[number]["slug"];

function getService(slug: ServiceSlug) {
  // Every slug in the union is in SITE.services, so this always finds one.
  return SITE.services.find((s) => s.slug === slug)!;
}

/** Title and description for a service's page, from its copy in lib/site.ts. */
export function serviceMetadata(slug: ServiceSlug): Metadata {
  const service = getService(slug);
  return { title: service.pageTitle, description: service.summary };
}

/**
 * One service's own page (/services/<slug>): where you are (breadcrumbs), what
 * the training is, a photo, links to the other services, then the usual call
 * to action. Each service has a small static route that renders this.
 */
export function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const service = getService(slug);
  const photo = SERVICE_PHOTOS[slug];
  const others = SITE.services.filter((s) => s.slug !== slug);
  return (
    <>
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/services">Services</Link>
          </li>
          <li>{service.title}</li>
        </ol>
      </nav>
      <PageHeader title={service.pageTitle} lead={service.summary} />
      <section className="section service-page" aria-labelledby="page-title">
        <div className="wrap hero-grid service-page-grid">
          <div>
            {service.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {"list" in service ? (
              <>
                <p>{service.listIntro}</p>
                <ul className="service-points">
                  {service.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <p className="service-note">
              {service.note} <Link href="/pricing">See session prices</Link>.
            </p>
            <HealthNote />
          </div>
          {photo ? (
            <Image
              className="hero-photo"
              src={photo.src}
              alt={photo.alt}
              sizes="(max-width: 56rem) 100vw, 26rem"
            />
          ) : null}
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="section-title">
            Related services
          </h2>
          <ul className="related-list">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.pageTitle}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ConsultCta tone="default" />
    </>
  );
}
