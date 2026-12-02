import { HealthNote } from "@/components/marketing/HealthNote";
import { formatUsd } from "@/lib/format";
import { SITE } from "@/lib/site";
import { sectionClass, titleClass, type SectionProps } from "./types";

/**
 * Session prices, one labelled group per kind of training (1-on-1, partner,
 * and the virtual versions of each). Each package is one row: how many
 * sessions, the total, then the per-session cost (or the single-session note).
 */
export function PricingSection({
  headingLevel = "h2",
  tone = "default",
  page = false,
}: Omit<SectionProps, "variant">) {
  const Heading = headingLevel;
  // Group headings sit one level below the section's (or page's) title.
  const GroupHeading = page || headingLevel === "h1" ? "h2" : "h3";
  return (
    <section
      className={sectionClass(tone)}
      aria-labelledby={page ? "page-title" : "pricing-title"}
    >
      <div className="wrap">
        {page ? null : (
          <>
            <Heading id="pricing-title" className={titleClass(headingLevel)}>
              Session prices
            </Heading>
            <p className="section-intro">{SITE.assessmentNote}</p>
          </>
        )}
        {SITE.pricing.map((group) => (
          <div key={group.id} className="price-group">
            <GroupHeading id={`price-group-${group.id}`} className="price-group-title">
              {group.title}
            </GroupHeading>
            <p className="price-group-intro">{group.intro}</p>
            <ul className="price-list" aria-labelledby={`price-group-${group.id}`}>
              {group.prices.map(({ sessions, total }) => (
                <li key={sessions} className="price-row">
                  <span className="price-sessions">
                    {sessions} {sessions === 1 ? "session" : "sessions"}
                  </span>
                  <span className="price-total">{formatUsd(total)}</span>
                  <span className="price-each">
                    {sessions > 1
                      ? `${formatUsd(total / sessions)} per session`
                      : group.firstSession !== undefined
                        ? `First session ${formatUsd(group.firstSession)}`
                        : "Pay as you go"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <HealthNote />
      </div>
    </section>
  );
}
