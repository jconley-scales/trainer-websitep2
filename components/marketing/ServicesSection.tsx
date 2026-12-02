import Link from "next/link";
import { SITE } from "@/lib/site";
import { sectionClass, type SectionProps } from "./types";

/**
 * The kinds of training, one card each, titled with a link to the service's
 * own page. On the home page ("How I can help") the cards use the short
 * `body` and end with a link to the prices; on /services (`page`) they use
 * the longer `summary` under the page's h1.
 */
export function ServicesSection({ tone = "default", page = false }: Pick<SectionProps, "tone" | "page">) {
  const CardHeading = page ? "h2" : "h3";
  return (
    <section className={sectionClass(tone)} aria-labelledby={page ? "page-title" : "services-title"}>
      <div className="wrap">
        {page ? null : (
          <h2 id="services-title" className="section-title">
            How I can help
          </h2>
        )}
        <ul className={page ? "service-grid service-grid--page" : "service-grid"}>
          {SITE.services.map((service) => (
            <li key={service.slug} className="service-card">
              <CardHeading className="service-title">
                <Link href={`/services/${service.slug}`}>{page ? service.pageTitle : service.title}</Link>
              </CardHeading>
              <p>{page ? service.summary : service.body}</p>
            </li>
          ))}
        </ul>
        {page ? null : (
          <p className="section-more">
            <Link className="button button-secondary" href="/pricing">
              See prices and packages
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
