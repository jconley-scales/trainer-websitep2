import { SITE } from "@/lib/site";
import { sectionClass, type SectionProps } from "./types";

type Step = { readonly title: string; readonly body: string };

/**
 * Numbered steps. By default the home page's "Getting started is simple";
 * the contact page passes its own "What happens next".
 */
export function StepsSection({
  tone = "default",
  id = "steps",
  title = "Getting started is simple",
  steps = SITE.steps,
}: Pick<SectionProps, "tone"> & { id?: string; title?: string; steps?: readonly Step[] }) {
  return (
    <section className={sectionClass(tone)} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        <ol className="steps-list">
          {steps.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="step-title">{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
