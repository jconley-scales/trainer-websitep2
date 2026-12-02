import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import AboutPage, { metadata as aboutMeta } from "@/app/(marketing)/about/page";
import BookPage from "@/app/(marketing)/book/page";
import ContactPage, { metadata as contactMeta } from "@/app/(marketing)/contact/page";
import FaqPage, { metadata as faqMeta } from "@/app/(marketing)/faq/page";
import HomePage from "@/app/(marketing)/page";
import PricingPage, { metadata as pricingMeta } from "@/app/(marketing)/pricing/page";
import PrivacyPage, { metadata as privacyMeta } from "@/app/(marketing)/privacy/page";
import BalancePage, { metadata as balanceMeta } from "@/app/(marketing)/services/balance-fall-prevention/page";
import InHomePage, { metadata as inHomeMeta } from "@/app/(marketing)/services/in-home-personal-training/page";
import ServicesPage, { metadata as servicesMeta } from "@/app/(marketing)/services/page";
import SeniorPage, { metadata as seniorMeta } from "@/app/(marketing)/services/senior-personal-training/page";
import VirtualPage, { metadata as virtualMeta } from "@/app/(marketing)/services/virtual-personal-training/page";
import TestimonialsPage, { metadata as testimonialsMeta } from "@/app/(marketing)/testimonials/page";
import { SiteFooter } from "@/components/SiteFooter";
import { formatUsd } from "@/lib/format";
import { NAV_LINKS, SITE } from "@/lib/site";

function render(node: React.ReactNode) {
  return new DOMParser().parseFromString(
    `<body>${renderToStaticMarkup(node)}</body>`,
    "text/html",
  );
}

describe("dedicated public pages", () => {
  const pages = [
    ["about", AboutPage, aboutMeta, `About ${SITE.trainerFirstName}`],
    ["pricing", PricingPage, pricingMeta, "Session prices"],
    ["testimonials", TestimonialsPage, testimonialsMeta, "What clients say"],
    ["contact", ContactPage, contactMeta, "Get in touch"],
    ["privacy", PrivacyPage, privacyMeta, "Your privacy"],
    ["services", ServicesPage, servicesMeta, "Training services"],
    ["faq", FaqPage, faqMeta, "Frequently asked questions"],
  ] as const;

  it.each(pages)("%s renders exactly one h1 and exports metadata", (_name, Page, meta, h1) => {
    const doc = render(<Page />);
    const headings = doc.querySelectorAll("h1");
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toBe(h1);
    expect(meta.title).toBeTruthy();
    expect(meta.description).toBeTruthy();
  });

  it("about shows the credentials, the whole bio, the philosophy and every certification, with no photo", () => {
    const a = render(<AboutPage />);
    expect(a.querySelector(".about-credentials")?.textContent).toBe(SITE.credentials);
    expect(a.querySelector("img")).toBeNull();
    for (const p of SITE.about) expect(a.body.textContent).toContain(p);
    expect(a.body.textContent).toContain(SITE.philosophy);
    const certs = [...a.querySelectorAll(".cert-list li")].map((li) => li.textContent);
    expect(certs).toEqual([...SITE.certifications]);
    expect(certs).toHaveLength(6);
    expect(certs[0]).toBe("ACE Senior Fitness Specialist");
    expect(certs.at(-1)).toBe("Certified INSANITY Instructor");
  });

  it("pricing shows each labelled group with every package, its per-session cost and the assessment note", () => {
    const doc = render(<PricingPage />);
    const text = doc.body.textContent ?? "";
    expect(text).toContain(SITE.assessmentNote);
    const groups = [...doc.querySelectorAll(".price-group")];
    expect(groups).toHaveLength(SITE.pricing.length);
    SITE.pricing.forEach((group, i) => {
      const el = groups[i];
      expect(el.querySelector(".price-group-title")?.textContent).toBe(group.title);
      expect(el.querySelectorAll(".price-row")).toHaveLength(group.prices.length);
      const groupText = el.textContent ?? "";
      for (const { sessions, total } of group.prices) {
        expect(groupText).toContain(formatUsd(total));
        if (sessions > 1) expect(groupText).toContain(`${formatUsd(total / sessions)} per session`);
      }
      if (group.firstSession !== undefined) {
        expect(groupText).toContain(`First session ${formatUsd(group.firstSession)}`);
      }
    });
    expect(text).toContain("1-on-1 training");
    expect(text).toContain("Partner training");
    expect(text).toContain("First session $85");
  });

  it("testimonials shows every quote in full with the client's name", () => {
    const doc = render(<TestimonialsPage />);
    expect(doc.querySelectorAll(".testimonial-card")).toHaveLength(SITE.testimonials.length);
    for (const t of SITE.testimonials) {
      for (const p of t.quote) expect(doc.body.textContent).toContain(p);
      expect(doc.body.textContent).toContain(t.name);
    }
  });

  it("contact publishes no email, offers the trainer's phone, and has a message form with an email field", () => {
    const doc = render(<ContactPage />);
    expect(doc.querySelector('a[href^="mailto:"]')).toBeNull();
    const tel = [...doc.querySelectorAll('a[href^="tel:"]')];
    expect(tel.length).toBeGreaterThan(0);
    for (const a of tel) expect(a.getAttribute("href")).toBe(SITE.phone.href);
    expect(doc.querySelector("form")).not.toBeNull();
    expect(doc.querySelector('input[type="email"]')).not.toBeNull();
  });

  it("contact links to the privacy page from inside the form", () => {
    const doc = render(<ContactPage />);
    const link = doc.querySelector('form a[href="/privacy"]');
    expect(link?.textContent).toBe(SITE.privacy.linkLabel);
  });

  it("privacy explains what is collected, who sees it, how long it is kept and how to get it deleted", () => {
    const doc = render(<PrivacyPage />);
    const text = doc.body.textContent!.replace(/\s+/g, " ");
    // What is collected, and why.
    for (const item of ["name", "email", "phone", "note", "message"]) expect(text).toContain(item);
    expect(text).toMatch(/arrange and confirm (your )?sessions/);
    // Who it is shared with, and never sold.
    for (const company of ["Supabase", "Vercel", "Gmail"]) expect(text).toContain(company);
    expect(text).toMatch(/never sell/i);
    // How long it is kept, and how to see or delete it.
    expect(doc.querySelector("h2#privacy-keeping")?.textContent).toBeTruthy();
    // Bookings arranged by phone or message are recorded too, and kept as long.
    expect(doc.querySelector("#privacy-keeping")?.closest(".privacy-section")?.textContent).toMatch(
      /arrange a session by phone or message, I may record it here too, and it is kept for the same two years/,
    );
    expect(text).toMatch(/see or delete/i);
    expect(doc.querySelector('main a[href="/contact"], section a[href="/contact"]')).not.toBeNull();
    // Health details are optional.
    expect(text).toMatch(/health details/i);
    expect(text).toMatch(/optional/i);
  });

  it("booking shows the lowest per-session price and links to pricing", () => {
    const doc = render(<BookPage />);
    const note = doc.querySelector(".booking-price-note");
    // Virtual 1-on-1, 15 sessions for $875.
    expect(note?.textContent).toContain("Sessions from $58.33 each, in person or virtual.");
    expect(note?.querySelector('a[href="/pricing"]')).not.toBeNull();
  });

  it.each([
    ["booking", BookPage],
    ["contact", ContactPage],
    ["pricing", PricingPage],
  ] as const)("%s asks visitors to check with their doctor first", (_name, Page) => {
    const doc = render(<Page />);
    const notes = doc.querySelectorAll(".health-note");
    expect(notes).toHaveLength(1);
    expect(notes[0].textContent).toBe(SITE.healthNote);
    expect(SITE.healthNote).toMatch(/doctor/);
  });

  it("booking reassures visitors with the trainer's certifying bodies", () => {
    const doc = render(<BookPage />);
    expect(doc.querySelector(".booking-certs")?.textContent).toBe("Certified by ACE & NASM");
  });
});

describe("home page", () => {
  it("keeps the testimonial excerpt word for word from that client's testimonial", () => {
    const { name, quote } = SITE.testimonialHighlight;
    const source = SITE.testimonials.find((t) => t.name === name);
    expect(source?.quote.join(" ")).toContain(quote);
  });

  it("is a landing page: one h1, previews that link to each dedicated page", () => {
    const doc = render(<HomePage />);
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
    for (const href of ["/about", "/pricing", "/testimonials", "/contact"]) {
      expect(doc.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    }
    // A short about-me, not the full bio.
    expect(doc.body.textContent).toContain(SITE.about[0]);
    expect(doc.body.textContent).not.toContain(SITE.about[2]);
    expect(doc.body.textContent).not.toContain(SITE.philosophy);
    expect(doc.querySelector('a[href="/book"]')).not.toBeNull();
    // Every certification, under a subheading below the section's h2.
    const certs = [...doc.querySelectorAll(".cert-list li")].map((li) => li.textContent);
    expect(certs).toEqual([...SITE.certifications]);
    expect(doc.querySelector("h3.about-subtitle")?.textContent).toBe("Certifications");
    // The first testimonial in full, plus one short excerpt.
    expect(doc.querySelectorAll(".testimonial-card")).toHaveLength(2);
    expect(doc.body.textContent).toContain(SITE.testimonials[0].quote[0]);
    expect(doc.body.textContent).not.toContain(SITE.testimonials[1].quote[0]);
  });

  it("walks through the highlights, the three steps and every service, in order", () => {
    const doc = render(<HomePage />);
    const items = (sel: string) => [...doc.querySelectorAll(sel)].map((el) => el.textContent);
    expect(items(".highlights-list li")).toEqual([...SITE.highlights]);
    expect(doc.querySelector("ol.steps-list")).not.toBeNull();
    expect(items(".step-title")).toEqual(SITE.steps.map((s) => s.title));
    expect(items(".service-title")).toEqual(SITE.services.map((s) => s.title));
    const h2s = items("h2");
    expect(h2s.slice(0, 3)).toEqual(["Getting started is simple", "How I can help", "About Jervaughn"]);
  });

  it("shows the hero photo and the trainer's portrait", () => {
    const doc = render(<HomePage />);
    expect(doc.querySelector("img.hero-photo")).not.toBeNull();
    expect(doc.querySelector("img.about-photo")).not.toBeNull();
  });
});

describe("services", () => {
  const servicePages = [
    ["senior-personal-training", SeniorPage, seniorMeta],
    ["balance-fall-prevention", BalancePage, balanceMeta],
    ["in-home-personal-training", InHomePage, inHomeMeta],
    ["virtual-personal-training", VirtualPage, virtualMeta],
  ] as const;

  it("has a page for every service in lib/site.ts, and no others", () => {
    expect(servicePages.map(([slug]) => slug)).toEqual(SITE.services.map((s) => s.slug));
  });

  it.each(servicePages)("%s: its own h1, metadata, breadcrumbs, a photo and the other services", (slug, Page, meta) => {
    const service = SITE.services.find((s) => s.slug === slug)!;
    const doc = render(<Page />);
    expect([...doc.querySelectorAll("h1")].map((h) => h.textContent)).toEqual([service.pageTitle]);
    expect(meta).toEqual({ title: service.pageTitle, description: service.summary });
    const crumbs = doc.querySelector('nav[aria-label="Breadcrumb"]');
    expect([...(crumbs?.querySelectorAll("a") ?? [])].map((a) => a.getAttribute("href"))).toEqual(["/", "/services"]);
    for (const p of service.paragraphs) expect(doc.body.textContent).toContain(p);
    expect(doc.querySelector("img.hero-photo")?.getAttribute("alt")).toBeTruthy();
    const related = [...doc.querySelectorAll(".related-list a")].map((a) => a.getAttribute("href"));
    expect(related).toEqual(SITE.services.filter((s) => s.slug !== slug).map((s) => `/services/${s.slug}`));
    expect(doc.querySelector('a[href="/pricing"]')).not.toBeNull();
    expect(doc.body.textContent).toContain(SITE.healthNote);
  });

  it("/services lists every service with a link to its page", () => {
    const doc = render(<ServicesPage />);
    const links = [...doc.querySelectorAll(".service-title a")].map((a) => [a.textContent, a.getAttribute("href")]);
    expect(links).toEqual(SITE.services.map((s) => [s.pageTitle, `/services/${s.slug}`]));
  });

  it("the home page's service cards link to the same pages", () => {
    const doc = render(<HomePage />);
    const hrefs = [...doc.querySelectorAll(".service-title a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(SITE.services.map((s) => `/services/${s.slug}`));
  });
});

describe("FAQ", () => {
  it("shows every question as a heading with its answer", () => {
    const doc = render(<FaqPage />);
    expect([...doc.querySelectorAll("h2.faq-question")].map((h) => h.textContent)).toEqual(
      SITE.faq.map((f) => f.question),
    );
    for (const f of SITE.faq) expect(doc.body.textContent).toContain(f.answer);
    expect(doc.querySelector('.faq-item a[href="/pricing"]')).not.toBeNull();
  });

  it("quotes only prices the pricing page really lists", () => {
    const listed = new Set(
      SITE.pricing.flatMap((g) => [
        ...g.prices.flatMap(({ sessions, total }) => [formatUsd(total), formatUsd(total / sessions)]),
        ...(g.firstSession !== undefined ? [formatUsd(g.firstSession)] : []),
      ]),
    );
    const quoted = SITE.faq.flatMap((f) => f.answer.match(/\$\d{1,3}(?:,\d{3})*(?:\.\d\d)?/g) ?? []);
    expect(quoted.length).toBeGreaterThan(0);
    for (const price of quoted) expect(listed, price).toContain(price);
  });

  it("gives no email address, and no phone number but the trainer's", () => {
    const text = [SITE.faqIntro, ...SITE.faq.map((f) => f.answer)].join(" ");
    const phones = text.match(/\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}/g) ?? [];
    expect(phones.length).toBeGreaterThan(0);
    for (const phone of phones) expect(phone).toBe(SITE.phone.display);
    expect(text).not.toMatch(/@/);
  });

  it("the phone link dials the number it shows", () => {
    expect(SITE.phone.href).toBe(`tel:+1${SITE.phone.display.replace(/\D/g, "")}`);
  });
});

describe("contact page", () => {
  it("says what happens next, in order, before the form", () => {
    const doc = render(<ContactPage />);
    expect(doc.querySelector("#next-steps-title")?.textContent).toBe("What happens next");
    expect([...doc.querySelectorAll(".step-title")].map((h) => h.textContent)).toEqual(
      SITE.contactSteps.map((s) => s.title),
    );
  });
});

describe("navigation links", () => {
  it("point at real routes, not anchors", () => {
    expect(NAV_LINKS.map((l) => l.href)).toEqual([
      "/",
      "/about",
      "/services",
      "/pricing",
      "/testimonials",
      "/faq",
      "/contact",
    ]);
  });
});

describe("footer", () => {
  it("links to the privacy page", () => {
    const doc = render(<SiteFooter />);
    const link = doc.querySelector('nav[aria-label="Footer"] a[href="/privacy"]');
    expect(link?.textContent).toBe("Privacy");
  });
});

describe("prices", () => {
  it("formats whole dollars without cents", () => {
    expect(formatUsd(85)).toBe("$85");
    expect(formatUsd(1050)).toBe("$1,050");
    expect(formatUsd(80)).toBe("$80");
  });

  it("shows both cent digits when there are cents", () => {
    expect(formatUsd(78.5)).toBe("$78.50");
    expect(formatUsd(230 / 3)).toBe("$76.67");
  });
});
