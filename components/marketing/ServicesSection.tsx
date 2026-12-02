import Link from "next/link";
import { SITE } from "@/lib/site";
import { sectionClass, type SectionProps } from "./types";

/** "How I can help": the kinds of training on offer, with a link to the prices. */
export function ServicesSection({ tone = "default" }: Pick<SectionProps, "tone">) {
  return (
    <section className={sectionClass(tone)} aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title" className="section-title">
          How I can help
        </h2>
        <ul className="service-grid">
          {SITE.services.map((service) => (
            <li key={service.title} className="service-card">
              <h3 className="service-title">{service.title}</h3>
              <p>{service.body}</p>
            </li>
          ))}
        </ul>
        <p className="section-more">
          <Link className="button button-secondary" href="/pricing">
            See prices and packages
          </Link>
        </p>
      </div>
    </section>
  );
}
