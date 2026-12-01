import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectGallery } from "@/components/project-gallery";
import { whatsappLink } from "@/data/site";
import { getSiteContent } from "@/sanity/site-content";

export const metadata: Metadata = {
  title: "Projects & Field Work",
  description:
    "See field photos of irrigation, water supply, solar equipment and storage systems featured by Oasis Irrigation Solutions.",
};

export default async function ProjectsPage() {
  const { projectPhotos } = await getSiteContent();

  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src="/images/bolted-water-storage-tank.webp"
            alt="A large bolted water storage tank inside a fenced compound"
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">Projects / From the field</p>
          <h1>Water systems at work in the field.</h1>
          <p className="v2-page-hero__lead">
            Explore photos of irrigation pipework, water supply, solar equipment
            and storage. Contact Oasis to discuss your needs and confirm the right
            support for your project.
          </p>
          <Link
            href={whatsappLink("Hello Oasis, I'd like to discuss a project.")}
            target="_blank" rel="noreferrer"
            className="v2-btn v2-btn--light v2-page-hero__cta"
          >
            <MessageCircle size={16} /> Talk to our team
          </Link>
        </div>
      </section>

      {/* GALLERY */}
      <ProjectGallery photos={projectPhotos} />

      {/* CTA */}
      <section className="v2-cta">
        <div className="v2-cta__bg">
          <Image src="/images/irrigation-installation-team.jpg" alt="Oasis team at a farm installation" fill sizes="100vw" className="v2-cta__bg-img" />
          <div className="v2-cta__overlay" />
        </div>
        <div className="page-width v2-cta__inner">
          <div className="v2-cta__copy">
            <p className="v2-label" style={{ color: "#b5e48c" }}>Start your project</p>
            <h2>Tell us about your farm.</h2>
            <p className="v2-cta__lead">
              Share your crop, water source and field size — we will help you find
              the right irrigation approach.
            </p>
          </div>
          <div className="v2-cta__actions">
            <Link
              href={whatsappLink("Hello Oasis, I'd like to discuss an irrigation project for my farm.")}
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
