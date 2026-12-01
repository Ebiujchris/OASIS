import type { Metadata } from "next";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductCatalogue } from "@/components/product-catalogue";
import { getSiteContent } from "@/sanity/site-content";

export const metadata: Metadata = {
  title: "Irrigation Products, Pumps & Fittings",
  description:
    "Browse drip irrigation fittings, pumps, pipes and water storage from Oasis Irrigation Solutions in Uganda.",
};

export default async function ProductsPage() {
  const { products } = await getSiteContent();

  return (
    <div className="v2">

      {/* PAGE HEADER */}
      <section className="v2-page-hero">
        <div className="v2-page-hero__bg">
          <Image
            src="/images/irrigation-mainline-connections.webp"
            alt="Blue drip-line connectors installed in a larger irrigation pipe"
            fill priority className="v2-page-hero__img" sizes="100vw"
          />
          <div className="v2-page-hero__scrim" />
        </div>
        <div className="page-width v2-page-hero__inner">
          <p className="v2-eyebrow">Products / Irrigation essentials</p>
          <h1>Good systems start with the right components.</h1>
          <p className="v2-page-hero__lead">
            Browse a selection of irrigation products and ask us about
            availability, compatibility and pricing for your project.
          </p>
          <Link href="/contact/" className="v2-page-hero__link">
            Need help choosing? <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* CATALOGUE */}
      <section className="v2-section v2-catalogue">
        <div className="page-width">
          <div className="v2-sec-head v2-sec-head--row">
            <div>
              <span className="v2-label">Browse the range</span>
              <h2>Irrigation products.</h2>
            </div>
            <span className="v2-catalogue-count">
              {String(products.length).padStart(2, "0")} products
            </span>
          </div>
          <ProductCatalogue items={products} />
        </div>
      </section>

      {/* NOTE */}
      <div className="v2-catalogue-note">
        <div className="page-width v2-catalogue-note__inner">
          <BadgeCheck size={20} />
          <p>Product details and availability may vary. Contact Oasis to confirm what is right for your project.</p>
        </div>
      </div>

    </div>
  );
}
