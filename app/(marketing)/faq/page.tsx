import type { Metadata } from "next";
import Link from "next/link";
import { ConsultCta } from "@/components/marketing/ConsultCta";
import { PageHeader } from "@/components/marketing/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Answers to common questions about personal training for older adults with ${SITE.trainer}: safety, equipment, the first session, prices, partner and virtual training.`,
};

/** Every question as its own h2, answer below it, all open: nothing to click to read. */
export default function FaqPage() {
  return (
    <>
      <PageHeader title="Frequently asked questions" lead={SITE.faqIntro} />
      <section className="section" aria-labelledby="page-title">
        <div className="wrap faq-list">
          {SITE.faq.map((item) => (
            <div key={item.question} className="faq-item">
              <h2 className="faq-question">{item.question}</h2>
              <p>{item.answer}</p>
              {"link" in item ? (
                <p>
                  <Link href={item.link.href}>{item.link.label}</Link>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>
      <ConsultCta />
    </>
  );
}
