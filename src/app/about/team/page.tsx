import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the people featured in Oasis Irrigation Solutions' field and installation work.",
};

const teamPhotos = [
  {
    image: "/images/irrigation-installation-team.jpg",
    alt: "A technician assembling irrigation pipe connections in a field",
    caption: "Preparing irrigation pipework",
    type: "Installation work",
  },
  {
    image: "/images/solar-installation-team.jpg",
    alt: "Team members carrying a solar panel at a farm site",
    caption: "Moving solar equipment into position",
    type: "Solar equipment",
  },
  {
    image: "/images/farm-water-point-team.jpg",
    alt: "People working together at an outdoor water point",
    caption: "Working at a farm water point",
    type: "Water supply",
  },
  {
    image: "/images/farm-water-pumping-team.webp",
    alt: "Team members beside a petrol water pump at a farm channel",
    caption: "Water pumping at a farm site",
    type: "Water pumping",
  },
  {
    image: "/images/tank-installation-team.jpg",
    alt: "Workers and lifting equipment at a raised tank installation",
    caption: "Team installing a raised water tank",
    type: "Water storage",
  },
  {
    image: "/images/irrigation-pipe-team-project.jpg",
    alt: "Team handling large irrigation pipes at a project site",
    caption: "Handling pipe at a project site",
    type: "Irrigation installation",
  },
];

export default function TeamPage() {
  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src="/images/solar-installation-team.webp"
            alt="Team members carrying a solar panel at a farm site"
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">About Oasis / Our Team</p>
          <h1>People working together on practical water solutions.</h1>
          <p className="v2-page-hero__lead">
            Our field photos show people involved in irrigation, solar and water-supply activities.
            Get in touch to discuss your project and the support you need.
          </p>
        </div>
      </section>

      {/* TEAM PHOTO GRID */}
      <section className="v2-section v2-team">
        <div className="page-width">
          <div className="v2-sec-head">
            <span className="v2-label">From the field</span>
            <h2>Oasis in action.</h2>
          </div>
          <div className="v2-team-grid">
            {teamPhotos.map((ph, i) => (
              <figure
                key={ph.image}
                className="v2-team-photo"
                style={{ "--i": i } as React.CSSProperties}
              >
                <Image src={ph.image} alt={ph.alt} fill sizes="(max-width:600px) 100vw, 33vw" />
                <div className="v2-gal-item__shade" />
                <figcaption>
                  <span>{ph.type}</span>
                  <strong>{ph.caption}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="v2-cta">
        <div className="v2-cta__bg">
          <Image src="/images/farm-water-pumping-team.jpg" alt="Team at a farm water pumping site" fill sizes="100vw" className="v2-cta__bg-img" />
          <div className="v2-cta__overlay" />
        </div>
        <div className="page-width v2-cta__inner">
          <div className="v2-cta__copy">
            <p className="v2-label" style={{ color: "#b5e48c" }}>Work with us</p>
            <h2>Discuss your farm project.</h2>
            <p className="v2-cta__lead">
              Contact Oasis to talk about irrigation, solar or water supply for your farm.
            </p>
          </div>
          <div className="v2-cta__actions">
            <Link
              href={whatsappLink("Hello Oasis, I'd like to discuss a farm project.")}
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
