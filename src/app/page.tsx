import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sprout,
  Sun,
  Users,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company, whatsappLink } from "@/data/site";
import { getSiteContent } from "@/sanity/site-content";

export const metadata: Metadata = {
  title: "Oasis Irrigation Solutions | Smart Irrigation for Uganda",
  description:
    "Practical drip irrigation products, expert installation and farm support for growers across Uganda. Offices in Kampala and Gulu.",
};

const services = [
  { n: "01", label: "Irrigation Planning & Installation", href: "/services/irrigation/" },
  { n: "02", label: "Boreholes & Water Supply",          href: "/services/boreholes/" },
  { n: "03", label: "Water Pumps",                       href: "/services/water-pumps/" },
  { n: "04", label: "Solar Equipment",                   href: "/services/solar-equipment/" },
  { n: "05", label: "Repairs & Maintenance",             href: "/services/repairs-maintenance/" },
  { n: "06", label: "Irrigation Product Guidance",       href: "/services/product-guidance/" },
];

const stats = [
  { value: "2", label: "Offices in Uganda" },
  { value: "Drip", label: "Precision Systems" },
  { value: "Solar", label: "Off-grid Pumping" },
  { value: "Kampala", label: "& Gulu" },
];

const reasons = [
  {
    icon: Sprout,
    title: "Farm-focused",
    body: "Every system is designed around your crops, field layout and water source — not a generic catalogue pick.",
  },
  {
    icon: Wrench,
    title: "Full-service support",
    body: "From planning and installation through to maintenance and repairs — one team, all stages.",
  },
  {
    icon: Droplets,
    title: "Water-efficient",
    body: "Drip systems deliver water directly to root zones, cutting waste and improving yield.",
  },
  {
    icon: Users,
    title: "Local to Uganda",
    body: "Based in Kampala and Gulu, we understand Ugandan farms, crops and growing conditions.",
  },
  {
    icon: Sun,
    title: "Solar-ready",
    body: "Off-grid farms covered. Solar pumping options for boreholes and water supply systems.",
  },
  {
    icon: Leaf,
    title: "Long-term thinking",
    body: "We plan systems that work with Uganda's seasons, soils and farm water realities.",
  },
];

export default async function HomePage() {
  const content = await getSiteContent();
  const products = content.products.slice(0, 4);
  const photos = content.fieldPhotos.slice(0, 8);

  return (
    <div className="v2">

      {/* ══════════════════════════════════════════
          CINEMATIC HERO — full bleed
      ══════════════════════════════════════════ */}
      <section className="v2-hero" aria-label="Hero">
        <div className="v2-hero__bg">
          <Image
            src="/images/farm-irrigation.webp"
            alt="A grower watering crops in a Ugandan field"
            fill priority
            className="v2-hero__img"
            sizes="100vw"
          />
          <div className="v2-hero__scrim" aria-hidden="true" />
        </div>

        <div className="v2-hero__content page-width">
          <div className="v2-hero__inner">
            <p className="v2-eyebrow">
              <MapPin size={12} /> Uganda — Kampala &amp; Gulu
            </p>
            <h1 className="v2-hero__h1">
              Smarter water.<br />
              <span className="v2-hero__h1-line2">Better farms.</span>
            </h1>
            <p className="v2-hero__sub">
              Drip irrigation, solar pumps, boreholes and full installation
              support — designed for growers across Uganda.
            </p>
            <div className="v2-hero__actions">
              <Link
                href={whatsappLink("Hello Oasis, I'd like an irrigation quote for my farm.")}
                target="_blank" rel="noreferrer"
                className="v2-btn v2-btn--light"
              >
                <MessageCircle size={17} /> Get an irrigation quote
              </Link>
              <Link href="/services/" className="v2-btn v2-btn--ghost">
                Our services <ArrowRight size={16} />
              </Link>
            </div>
            <a href={`tel:${company.phone}`} className="v2-hero__phone">
              <Phone size={14} /> {company.phoneDisplay}
            </a>
          </div>

          {/* Stat chips — bottom of hero */}
          <div className="v2-hero__stats" aria-label="Quick facts">
            {stats.map((s) => (
              <div key={s.label} className="v2-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <span className="v2-hero__scroll" aria-hidden="true" />
      </section>

      {/* ══════════════════════════════════════════
          INTRO STRIP
      ══════════════════════════════════════════ */}
      <section className="v2-intro">
        <div className="page-width v2-intro__inner">
          <p className="v2-intro__text">
            Oasis Irrigation Solutions supplies and installs practical irrigation
            systems for farms growing maize, horticulture, coffee, vegetables and
            more — across Uganda.
          </p>
          <Link href="/about/" className="v2-intro__link">
            About Oasis <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WHAT WE DO — split panels
      ══════════════════════════════════════════ */}
      <section className="v2-section v2-what">
        <div className="page-width">
          <div className="v2-sec-head">
            <span className="v2-label">What we do</span>
            <h2>Water. Installed. Maintained.</h2>
          </div>

          {/* Panel A — image left */}
          <div className="v2-panel">
            <div className="v2-panel__img v2-panel__img--a">
              <Image
                src="/images/drip-lines-on-crops.webp"
                alt="Drip irrigation lines beside crops in a Ugandan field"
                fill sizes="(max-width:900px) 100vw, 50vw"
                className="v2-panel__photo"
              />
              <div className="v2-panel__tag">Drip irrigation · Uganda</div>
            </div>
            <div className="v2-panel__copy">
              <h3>Drip irrigation &amp; installation</h3>
              <p>
                We plan drip systems around your crops, field size and water
                source. Layouts cover vegetable beds, tree lines, greenhouse
                rows and open-field crops like maize, coffee and horticulture.
              </p>
              <Link href="/services/irrigation/" className="v2-panel__link">
                Irrigation services <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Panel B — image right */}
          <div className="v2-panel v2-panel--flip">
            <div className="v2-panel__img v2-panel__img--b">
              <Image
                src="/images/solar-water-system.jpg"
                alt="Solar-powered water system at a Ugandan farm"
                fill sizes="(max-width:900px) 100vw, 50vw"
                className="v2-panel__photo"
              />
              <div className="v2-panel__tag">Solar water · Uganda</div>
            </div>
            <div className="v2-panel__copy">
              <h3>Boreholes, pumps &amp; solar</h3>
              <p>
                Get water from a borehole, pond or other source — to storage,
                your irrigation network or both. Solar pump options for farms
                away from the grid.
              </p>
              <Link href="/services/boreholes/" className="v2-panel__link">
                Water supply services <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Panel C — image left */}
          <div className="v2-panel">
            <div className="v2-panel__img v2-panel__img--c">
              <Image
                src="/images/irrigation-mainline-connections.webp"
                alt="Irrigation mainline pipe connections being assembled"
                fill sizes="(max-width:900px) 100vw, 50vw"
                className="v2-panel__photo"
              />
              <div className="v2-panel__tag">Maintenance · Uganda</div>
            </div>
            <div className="v2-panel__copy">
              <h3>Repairs &amp; maintenance</h3>
              <p>
                Leaks, blockages, low flow or failed components — share the
                issue and we will advise on inspection and practical next steps.
                Photos and system details help.
              </p>
              <Link href="/services/repairs-maintenance/" className="v2-panel__link">
                Maintenance support <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SERVICES — editorial numbered list
      ══════════════════════════════════════════ */}
      <section className="v2-section v2-services">
        <div className="page-width">
          <div className="v2-sec-head v2-sec-head--row">
            <div>
              <span className="v2-label">Services</span>
              <h2>Everything you need on one farm.</h2>
            </div>
            <Link href="/services/" className="v2-sec-link">
              All services <ArrowUpRight size={15} />
            </Link>
          </div>
          <ul className="v2-svc-list" role="list">
            {services.map((s) => (
              <li key={s.n}>
                <Link href={s.href} className="v2-svc-row">
                  <span className="v2-svc-row__n">{s.n}</span>
                  <span className="v2-svc-row__label">{s.label}</span>
                  <span className="v2-svc-row__arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          PRODUCTS — horizontal scroll strip
      ══════════════════════════════════════════ */}
      <section className="v2-section v2-products">
        <div className="page-width">
          <div className="v2-sec-head v2-sec-head--row">
            <div>
              <span className="v2-label">Products</span>
              <h2>Irrigation equipment, in stock.</h2>
            </div>
            <Link href="/products/" className="v2-sec-link">
              View all <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="v2-products__scroll">
          {products.map((p, i) => (
            <article key={p.name} className="v2-prod" style={{ "--i": i } as React.CSSProperties}>
              <div className="v2-prod__img">
                <Image src={p.image} alt={p.alt} fill sizes="380px" />
                <div className="v2-prod__scrim" />
              </div>
              <div className="v2-prod__body">
                <span className="v2-prod__cat">{p.detail}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <Link
                  href={whatsappLink(`Hello Oasis, I'd like to request a quote for: ${p.name}`)}
                  target="_blank" rel="noreferrer"
                  className="v2-prod__cta"
                >
                  Request a quote <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WHY OASIS — alternating icon rows
      ══════════════════════════════════════════ */}
      <section className="v2-section v2-why">
        <div className="page-width">
          <div className="v2-sec-head">
            <span className="v2-label">Why Oasis</span>
            <h2>Built for Ugandan farms.</h2>
          </div>
          <div className="v2-why__grid">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="v2-reason" style={{ "--i": i } as React.CSSProperties}>
                  <span className="v2-reason__icon"><Icon size={22} /></span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          GALLERY — masonry-style grid
      ══════════════════════════════════════════ */}
      <section className="v2-section v2-gallery">
        <div className="page-width">
          <div className="v2-sec-head v2-sec-head--row">
            <div>
              <span className="v2-label">From the field</span>
              <h2>Projects across Uganda.</h2>
            </div>
            <Link href="/projects/" className="v2-sec-link">
              See all projects <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="v2-gallery__grid">
            {photos.map((ph, i) => (
              <figure
                key={ph.image}
                className={`v2-gal-item v2-gal-item--${i}`}
                style={{ "--i": i } as React.CSSProperties}
              >
                <Image src={ph.image} alt={ph.alt} fill sizes="(max-width:600px) 100vw, 40vw" />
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

      {/* ══════════════════════════════════════════
          PROCESS — 3 steps, horizontal timeline
      ══════════════════════════════════════════ */}
      <section className="v2-section v2-process">
        <div className="page-width">
          <div className="v2-sec-head">
            <span className="v2-label">How to start</span>
            <h2>From first message to working system.</h2>
          </div>
          <div className="v2-steps">
            <div className="v2-step">
              <div className="v2-step__num">1</div>
              <div className="v2-step__line" aria-hidden="true" />
              <h3>Tell us about your farm</h3>
              <p>Share your crop, water source, field size and what you need. No technical knowledge required.</p>
            </div>
            <div className="v2-step">
              <div className="v2-step__num">2</div>
              <div className="v2-step__line" aria-hidden="true" />
              <h3>We plan the right system</h3>
              <p>Our team recommends suitable equipment, pipe routes and installation based on your farm details.</p>
            </div>
            <div className="v2-step">
              <div className="v2-step__num">3</div>
              <h3>We deliver &amp; install</h3>
              <p>Equipment sourced, installed on-site. We stay available for maintenance and follow-up.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FINAL CTA — dark full-width bar
      ══════════════════════════════════════════ */}
      <section className="v2-cta">
        <div className="v2-cta__bg">
          <Image
            src="/images/irrigation-installation-team.jpg"
            alt="Oasis team at a farm installation site"
            fill sizes="100vw"
            className="v2-cta__bg-img"
          />
          <div className="v2-cta__overlay" />
        </div>
        <div className="page-width v2-cta__inner">
          <div className="v2-cta__copy">
            <p className="v2-label" style={{ color: "#b5e48c" }}>Ready to start?</p>
            <h2>Tell us about your farm.</h2>
            <p className="v2-cta__lead">
              Share your crop, water source and field size — we will help you
              find the right irrigation approach for your farm in Uganda.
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
              Contact us <ArrowRight size={16} />
            </Link>
            <div className="v2-cta__location">
              <MapPin size={13} />
              Kampala &amp; Gulu — serving growers across Uganda
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
