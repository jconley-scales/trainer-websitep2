import Link from "next/link";
import { SITE } from "@/lib/site";
import { sectionClass, type SectionProps } from "./types";

/**
 * Closing call to action at the foot of the dedicated pages. Tinted by
 * default; pass tone="default" when the section above it is already tinted.
 */
export function ConsultCta({ tone = "alt" }: Pick<SectionProps, "tone">) {
  return (
    <section className={sectionClass(tone)} aria-labelledby="consult-title">
      <div className="wrap consult-box">
        <h2 id="consult-title" className="section-title">
          Ready to get started?
        </h2>
        <p className="section-intro">{SITE.contactIntro}</p>
        <div className="hero-actions">
          <Link className="button button--accent button--lg" href="/book">
            Book a session
          </Link>
          <Link className="button button-secondary button--lg" href="/contact">
            Ask a question
          </Link>
          <a className="button button-secondary button--lg" href={SITE.phone.href}>
            Call {SITE.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
