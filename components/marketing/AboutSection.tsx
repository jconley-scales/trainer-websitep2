import Image from "next/image";
import Link from "next/link";
import { PORTRAIT } from "@/lib/photos";
import { SITE } from "@/lib/site";
import { sectionClass, titleClass, type SectionProps } from "./types";

/**
 * About the trainer.
 * - "preview" (home page): the first paragraph and every certification beside
 *   the trainer's portrait, then a "Read more" link.
 * - "full" (/about): the credentials line, the whole bio and philosophy, then
 *   every certification, in one column with no photo.
 */
export function AboutSection({
  headingLevel = "h2",
  variant = "full",
  tone = "default",
  page = false,
}: SectionProps) {
  const Heading = headingLevel;
  const preview = variant === "preview";
  const title = page ? null : (
    <Heading id="about-title" className={titleClass(headingLevel)}>
      About {SITE.trainerFirstName}
    </Heading>
  );
  if (preview) {
    return (
      <section className={sectionClass(tone)} aria-labelledby="about-title">
        <div className="wrap about-grid">
          <div>
            {title}
            <p>{SITE.about[0]}</p>
            <CertList heading="h3" />
            <p className="section-more">
              <Link className="text-link" href="/about">
                Read more about {SITE.trainerFirstName}
              </Link>
            </p>
          </div>
          <Image
            className="about-photo"
            src={PORTRAIT.src}
            alt={PORTRAIT.alt}
            sizes="(max-width: 56rem) 100vw, 28rem"
          />
        </div>
      </section>
    );
  }
  return (
    <section
      className={sectionClass(tone)}
      aria-labelledby={page ? "page-title" : "about-title"}
    >
      <div className="wrap about-full">
        {title}
        <p className="about-credentials">{SITE.credentials}</p>
        {SITE.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="about-philosophy">{SITE.philosophy}</p>
        <CertList heading={page || headingLevel === "h1" ? "h2" : "h3"} />
      </div>
    </section>
  );
}

/** Every certification, under its own subheading one level below the section. */
function CertList({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <>
      <Heading className="about-subtitle">Certifications</Heading>
      <ul className="cert-list">
        {SITE.certifications.map((cert) => (
          <li key={cert}>{cert}</li>
        ))}
      </ul>
    </>
  );
}
