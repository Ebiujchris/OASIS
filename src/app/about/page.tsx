import type { Metadata } from "next";
import {
  ArrowUpRight,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  Sprout,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WaterJourney } from "@/components/water-journey";
import { company, whatsappLink } from "@/data/site";
import { getSiteContent } from "@/sanity/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { aboutPage } = await getSiteContent();
  return {
    title: aboutPage?.metaTitle || "About Oasis Irrigation Solutions",
    description:
      aboutPage?.metaDescription ||
      "Get to know Oasis Irrigation Solutions, an irrigation products and farm support business serving Uganda.",
  };
}

const values = [
  { icon: Droplets, title: "Water-conscious",  body: "Consider the water source and the needs of each farm before recommending anything." },
  { icon: Sprout,   title: "Grower-focused",   body: "Start with what you grow and how your farm works — not a product sheet." },
  { icon: Leaf,     title: "Clear and practical", body: "Make product choices and next steps easier to understand, every time." },
];

export default async function AboutPage() {
  const { aboutPage, contactPage, services } = await getSiteContent();
  const journeySteps = aboutPage?.journeySteps?.length
    ? aboutPage.journeySteps
    : [
        { title: "Water source",    description: "Start with the water available on your farm." },
        { title: "Pump & storage",  description: "Plan how water can be moved and stored for use." },
        { title: "Irrigation lines",description: "Carry water through pipes and irrigation lines." },
        { title: "Growing crops",   description: "Deliver water to the areas where crops are growing." },
      ];

  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src={aboutPage?.heroImage?.url || "/images/solar-installation-team.webp"}
            alt={aboutPage?.heroImage?.alt || "Team carrying a solar panel at a farm site"}
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">{aboutPage?.heroEyebrow || "About Oasis"}</p>
          <h1>{aboutPage?.heroTitle || "Helping farms grow with water used wisely."}</h1>
          <p className="v2-page-hero__lead">
            {aboutPage?.heroLead || "Oasis Irrigation Solutions brings together irrigation products and practical support to help growers make confident choices for their farms."}
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="v2-section v2-about-story">
        <div className="page-width v2-about-story__inner">
          <div className="v2-about-story__copy">
            <span className="v2-label">{aboutPage?.storyEyebrow || "Who we are"}</span>
            <h2>{aboutPage?.storyTitle || "Irrigation should make sense for the people using it."}</h2>
            {(aboutPage?.storyParagraphs?.length
              ? aboutPage.storyParagraphs
              : [
                  "We believe choosing irrigation equipment should feel clear, not complicated. That means asking about the farm, understanding the water available and helping you explore options that fit the project.",
                  "Every setup has its own requirements. Crop type, field layout, water source and existing equipment all help shape a useful conversation about products, planning and installation support.",
                ]
            ).map((p) => <p key={p}>{p}</p>)}
            <Link
              href={whatsappLink("Hello Oasis, I'd like to discuss my farm.")}
              target="_blank" rel="noreferrer"
              className="v2-btn v2-btn--green v2-about-story__cta"
            >
              <MessageCircle size={17} /> Talk to our team
            </Link>
          </div>
          <div className="v2-about-story__photos">
            <div className="v2-about-photo v2-about-photo--large">
              <Image
                src={aboutPage?.storyImageLarge?.url || "/images/farm-watering.jpg"}
                alt={aboutPage?.storyImageLarge?.alt || "A farm irrigation hose watering crops"}
                fill sizes="(max-width:800px) 90vw, 36vw"
              />
              <span className="v2-about-photo__label">
                <Droplets size={13} /> {aboutPage?.storyImageLabel || "Water for growing"}
              </span>
            </div>
            <div className="v2-about-photo v2-about-photo--small">
              <Image
                src={aboutPage?.storyImageSmall?.url || "/images/water-infrastructure.jpg"}
                alt={aboutPage?.storyImageSmall?.alt || "Irrigation infrastructure on a farm"}
                fill sizes="(max-width:800px) 60vw, 22vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WATER JOURNEY */}
      <WaterJourney
        eyebrow={aboutPage?.journeyEyebrow}
        title={aboutPage?.journeyTitle}
        description={aboutPage?.journeyDescription}
        steps={journeySteps}
        note={aboutPage?.journeyNote}
        linkText={aboutPage?.journeyLink}
      />

      {/* SERVICES GRID */}
      <section className="v2-section v2-about-services">
        <div className="page-width">
          <div className="v2-sec-head v2-sec-head--row">
            <div>
              <span className="v2-label">{aboutPage?.servicesEyebrow || "How we can help"}</span>
              <h2>{aboutPage?.servicesTitle || "Support for the whole water journey."}</h2>
            </div>
            <Link href="/services/" className="v2-sec-link">
              {aboutPage?.servicesLink || "All services"} <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="v2-about-svc-grid">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="v2-about-svc-card"
                style={{ "--i": i } as React.CSSProperties}
              >
                <div className="v2-about-svc-card__img">
                  <Image src={s.image} alt={s.alt} fill sizes="380px" />
                  <div className="v2-about-svc-card__dim" />
                </div>
                <div className="v2-about-svc-card__body">
                  <span className="v2-about-svc-card__n">{s.number}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <span className="v2-about-svc-card__arrow"><ArrowUpRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="v2-coverage-bar">
            <MapPin size={18} />
            <div>
              <strong>{aboutPage?.coverageTitle || "Serving growers throughout Uganda"}</strong>
              <span>
                {aboutPage?.coverageDescription ||
                  `Oasis has offices in ${(contactPage?.locations?.length ? contactPage.locations : company.locations).join(" and ")}.`}
              </span>
            </div>
            <Link href="/contact/" className="v2-sec-link">
              {aboutPage?.coverageLink || "Get in touch"} <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="v2-section v2-values">
        <div className="page-width">
          <div className="v2-sec-head" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
            <span className="v2-label">{aboutPage?.valuesEyebrow || "What guides us"}</span>
            <h2>{aboutPage?.valuesTitle || "A practical approach to every project."}</h2>
          </div>
          <div className="v2-values-grid">
            {(aboutPage?.values?.length ? aboutPage.values.map((v, i) => ({
              icon: values[i % values.length].icon,
              title: v.title,
              body: v.description,
            })) : values).map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="v2-value-card" style={{ "--i": i } as React.CSSProperties}>
                  <span className="v2-value-card__icon"><Icon size={22} /></span>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="v2-cta">
        <div className="v2-cta__bg">
          <Image src="/images/farm-water-team.jpg" alt="Farm team at a water installation" fill sizes="100vw" className="v2-cta__bg-img" />
          <div className="v2-cta__overlay" />
        </div>
        <div className="page-width v2-cta__inner">
          <div className="v2-cta__copy">
            <p className="v2-label" style={{ color: "#b5e48c" }}>{aboutPage?.ctaEyebrow || "Let's grow together"}</p>
            <h2>{aboutPage?.ctaTitle || "Tell us what your farm needs."}</h2>
            <p className="v2-cta__lead">{aboutPage?.ctaDescription || "Oasis is here to talk through your irrigation project."}</p>
          </div>
          <div className="v2-cta__actions">
            <Link
              href={whatsappLink("Hello Oasis, I'd like to discuss my farm.")}
              target="_blank" rel="noreferrer"
              className="v2-btn v2-btn--light"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </Link>
            <Link href="/contact/" className="v2-btn v2-btn--ghost">
              Contact us <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
