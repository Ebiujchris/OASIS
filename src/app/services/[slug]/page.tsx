import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { whatsappLink } from "@/data/site";
import { getSiteContent } from "@/sanity/site-content";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { services } = await getSiteContent();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getSiteContent();
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: `${service.title} | Oasis Irrigation Solutions`,
    description: service.detailIntro,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const { services } = await getSiteContent();
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src={service.image} alt={service.alt}
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">
            <Link href="/services/" style={{ color: "inherit" }}>Services</Link>
            {" / "}{service.title}
          </p>
          <h1>{service.title}</h1>
          <p className="v2-page-hero__lead">{service.detailIntro}</p>
          <Link
            href={whatsappLink(`Hello Oasis, I would like to discuss ${service.title.toLowerCase()} for my farm.`)}
            target="_blank" rel="noreferrer"
            className="v2-btn v2-btn--light v2-page-hero__cta"
          >
            <MessageCircle size={16} /> Enquire about this service
          </Link>
        </div>
      </section>

      {/* DETAIL — points + checklist */}
      <section className="v2-section v2-svc-info">
        <div className="page-width v2-svc-info__inner">
          <div className="v2-svc-info__points">
            <span className="v2-label">What to consider</span>
            <h2>Planning around your farm and equipment.</h2>
            <ul className="v2-svc-points">
              {service.detailPoints.map((point) => (
                <li key={point}>
                  <span className="v2-svc-points__check"><Check size={15} /></span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="v2-svc-checklist">
            <span className="v2-label">Helpful details to share</span>
            <h2>Start with what you know.</h2>
            <p>
              These details help make the conversation specific to your setup.
              If you are unsure, share what you have and ask us what else may be useful.
            </p>
            <ul className="v2-svc-checklist__list">
              {service.detailChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link href="/services/" className="v2-svc-back">
              <ArrowLeft size={15} /> All services
            </Link>
          </aside>
        </div>
      </section>

      {/* FIELD PHOTOS */}
      <section className="v2-section v2-svc-photos">
        <div className="page-width">
          <div className="v2-sec-head">
            <span className="v2-label">From the field</span>
            <h2>More from {service.title.toLowerCase()}.</h2>
          </div>
          <div className="v2-svc-photo-grid">
            {service.detailPhotos.map((photo) => (
              <figure className="v2-svc-photo" key={photo.image}>
                <Image
                  src={photo.image} alt={photo.alt} fill
                  sizes="(max-width:640px) 100vw, (max-width:1050px) 50vw, 33vw"
                />
                <div className="v2-gal-item__shade" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="v2-cta">
        <div className="v2-cta__bg">
          <Image src="/images/farm-irrigation.webp" alt="Farm irrigation in Uganda" fill sizes="100vw" className="v2-cta__bg-img" />
          <div className="v2-cta__overlay" />
        </div>
        <div className="page-width v2-cta__inner">
          <div className="v2-cta__copy">
            <p className="v2-label" style={{ color: "#b5e48c" }}>Ready to start?</p>
            <h2>Tell us about your farm.</h2>
            <p className="v2-cta__lead">
              Contact Oasis to discuss {service.title.toLowerCase()} for your farm in Uganda.
            </p>
          </div>
          <div className="v2-cta__actions">
            <Link
              href={whatsappLink(`Hello Oasis, I'd like to discuss ${service.title.toLowerCase()} for my farm.`)}
              target="_blank" rel="noreferrer"
              className="v2-btn v2-btn--light"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </Link>
            <Link href="/services/" className="v2-btn v2-btn--ghost">
              <ArrowLeft size={16} /> All services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
