import { SITE } from "@/lib/site";
import { sectionClass, type SectionProps } from "./types";

/** "Getting started is simple": the three steps from first contact to a training plan. */
export function StepsSection({ tone = "default" }: Pick<SectionProps, "tone">) {
  return (
    <section className={sectionClass(tone)} aria-labelledby="steps-title">
      <div className="wrap">
        <h2 id="steps-title" className="section-title">
          Getting started is simple
        </h2>
        <ol className="steps-list">
          {SITE.steps.map((step, i) => (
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
