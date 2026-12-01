import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./contact-form";
import { company, whatsappLinkForNumber } from "@/data/site";
import { getSiteContent } from "@/sanity/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { contactPage } = await getSiteContent();
  return {
    title: contactPage?.metaTitle || "Contact & Request a Quote",
    description:
      contactPage?.metaDescription ||
      "Contact Oasis Irrigation Solutions by phone or WhatsApp for irrigation products and project support throughout Uganda.",
  };
}

export default async function ContactPage() {
  const { contactPage } = await getSiteContent();
  const phone = contactPage?.phone || company.phone;
  const phoneDisplay = contactPage?.phoneDisplay || company.phoneDisplay;
  const whatsapp = contactPage?.whatsapp || company.whatsapp;
  const locations = contactPage?.locations?.length ? contactPage.locations : company.locations;

  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src={contactPage?.heroImage?.url || "/images/farm-water-point-team.webp"}
            alt={contactPage?.heroImage?.alt || "People collecting water at an outdoor water point"}
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">{contactPage?.heroEyebrow || "Contact / Let's talk"}</p>
          <h1>{contactPage?.heroTitle || "Tell us what you're growing."}</h1>
          <p className="v2-page-hero__lead">
            {contactPage?.heroLead || "Whether you need a product, have a system in mind or are just getting started, we'd be happy to hear about your project."}
          </p>
        </div>
      </section>

      {/* CONTACT BODY */}
      <section className="v2-section v2-contact">
        <div className="page-width v2-contact__inner">

          {/* FORM */}
          <div className="v2-contact__form">
            <ContactForm
              whatsappNumber={whatsapp}
              title={contactPage?.formTitle}
              description={contactPage?.formDescription}
              privacyNote={contactPage?.formPrivacyNote}
            />
          </div>

          {/* SIDEBAR */}
          <aside className="v2-contact__aside">
            <span className="v2-label">{contactPage?.contactEyebrow || "Other ways to reach us"}</span>
            <h2>{contactPage?.contactTitle || "We're only a message away."}</h2>
            <p>{contactPage?.contactDescription || "Contact us with your location and project details so we can point you in the right direction."}</p>

            <a className="v2-contact-card" href={`tel:${phone}`}>
              <span className="v2-contact-card__icon"><Phone size={18} /></span>
              <span>
                <small>Call Oasis</small>
                <strong>{phoneDisplay}</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>

            <a
              className="v2-contact-card"
              href={whatsappLinkForNumber(whatsapp, "Hello Oasis, I would like to ask about irrigation solutions.")}
              target="_blank" rel="noreferrer"
            >
              <span className="v2-contact-card__icon"><MessageCircle size={18} /></span>
              <span>
                <small>WhatsApp</small>
                <strong>Send us a message</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>

            <div className="v2-contact-locations">
              <h3><MapPin size={16} /> {contactPage?.locationsTitle || `Offices in ${locations.join(" & ")}`}</h3>
              <p>{contactPage?.locationsDescription || "Oasis serves customers throughout Uganda. Contact us for office directions and confirm the exact address before visiting."}</p>
              <div className="v2-location-pills">
                {locations.map((loc) => <span key={loc}>{loc}</span>)}
              </div>
            </div>

            <Link href="/services/" className="v2-sec-link" style={{ marginTop: 8 }}>
              {contactPage?.servicesLink || "See how we can help"} <ArrowUpRight size={14} />
            </Link>
          </aside>

        </div>
      </section>

    </div>
  );
}
