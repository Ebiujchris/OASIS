import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ServiceCatalogue } from "@/components/service-catalogue";
import { FieldGallery } from "@/components/field-gallery";
import { whatsappLink } from "@/data/site";
import { getSiteContent } from "@/sanity/site-content";

export const metadata: Metadata = {
  title: "Irrigation Planning, Installation & Farm Support",
  description:
    "Learn about irrigation planning, installation, water storage and product guidance from Oasis Irrigation Solutions.",
};

export default async function ServicesPage() {
  const { services, projectPhotos } = await getSiteContent();

  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src="/images/irrigation-installation-team.webp"
            alt="An irrigation technician assembling blue pipe connections in a field"
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">Services / Support for your setup</p>
          <h1>Practical help for every stage of irrigation.</h1>
          <p className="v2-page-hero__lead">
            Whether you are planning a new system or figuring out which
            fittings you need, start with a conversation about your farm.
          </p>
          <Link
            href={whatsappLink("Hello Oasis, I'd like to discuss my farm.")}
            target="_blank" rel="noreferrer"
            className="v2-btn v2-btn--light v2-page-hero__cta"
          >
            <MessageCircle size={16} /> Talk to our team
          </Link>
        </div>
      </section>

      {/* SERVICE LIST */}
      <section className="v2-section v2-svc-detail">
        <div className="page-width">
          <div className="v2-sec-head">
            <span className="v2-label">How we can help</span>
            <h2>Practical support for your water system.</h2>
            <p className="v2-sec-desc">
              Explore the service areas below. Each farm is different — share your water source,
              crops and goals to discuss a suitable next step.
            </p>
          </div>
          <ServiceCatalogue items={services} />
        </div>
      </section>

      {/* FIELD GALLERY */}
      <FieldGallery interactivePhotos photos={projectPhotos} />

      {/* PROCESS */}
      <section className="v2-section v2-process">
        <div className="page-width">
          <div className="v2-sec-head" style={{ textAlign: "center", maxWidth: 520, margin: "0 auto 56px" }}>
            <span className="v2-label">Next step</span>
            <h2>Let's talk about your farm.</h2>
          </div>
          <div className="v2-steps">
            <div className="v2-step">
              <div className="v2-step__num">1</div>
              <div className="v2-step__line" aria-hidden="true" />
              <h3>Tell us about your farm</h3>
              <p>Share your crops, water source and what you need help with.</p>
            </div>
            <div className="v2-step">
              <div className="v2-step__num">2</div>
              <div className="v2-step__line" aria-hidden="true" />
              <h3>Discuss suitable options</h3>
              <p>Explore products and approaches that may work for your setup.</p>
            </div>
            <div className="v2-step">
              <div className="v2-step__num">3</div>
              <h3>Plan a next step</h3>
              <p>Agree what to explore, quote or install next.</p>
            </div>
          </div>
          <div className="v2-steps-cta">
            <Link
              href={whatsappLink("Hello Oasis, I'd like to discuss an irrigation project for my farm.")}
              target="_blank" rel="noreferrer"
              className="v2-btn v2-btn--green"
            >
              <MessageCircle size={17} /> Start the conversation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
