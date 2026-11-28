import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  products,
  usps,
  settings,
  getProduct,
  getCategory,
  productsIn,
  formatPrice,
  formatQty,
  whatsappLink,
} from "@/content/site";
import ProductCard from "@/components/ProductCard";
import AddToEnquiry from "@/components/AddToEnquiry";
import Icon from "@/components/Icon";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = productsIn(product.category).filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <section className="product-detail">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs crumbs-dark">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/products">Shop</Link>
              </li>
              {category && (
                <li>
                  <Link href={`/products?category=${category.slug}`}>{category.name}</Link>
                </li>
              )}
              <li aria-current="page">{product.name}</li>
            </ol>
          </nav>

          <div className="product-layout">
            <div className="product-gallery">
              <div className="product-main-img">
                <Image src={product.image} alt={product.name} fill preload sizes="(max-width: 900px) 100vw, 50vw" />
                {product.badge && <span className="badge">{product.badge}</span>}
              </div>
              <div className="product-thumbs">
                {product.gallery.map((src) => (
                  <div key={src} className="product-thumb">
                    <Image src={src} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
                  </div>
                ))}
              </div>
            </div>

            <div className="product-info">
              {category && <p className="product-card-cat">{category.name}</p>}
              <h1 className="product-title">{product.name}</h1>
              <p className="product-summary">{product.description}</p>

              <div className="price-box">
                {settings.showPrices && product.price ? (
                  <p className="price price-lg">
                    <span>from</span> {formatPrice(product.price)}
                    <span>/pc</span>
                  </p>
                ) : (
                  <p className="price price-lg price-ask">Price on request</p>
                )}
                <p className="moq-pill">MOQ {formatQty(product.moq)} pcs</p>
              </div>
              <p className="price-note">Final price depends on size, print and quantity.</p>

              <AddToEnquiry slug={product.slug} moq={product.moq} />

              <a
                href={whatsappLink(`Hi, I'm interested in the ${product.name}. Can you share a quote?`)}
                className="btn btn-whatsapp btn-block"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={20} /> Ask about this on WhatsApp
              </a>

              <ul className="product-usps">
                {usps.map((u) => (
                  <li key={u}>
                    <Icon name="check" size={18} /> {u}
                  </li>
                ))}
              </ul>

              <h2 className="info-heading">Specifications</h2>
              <dl className="specs">
                {Object.entries(product.specs).map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="info-heading">Customisation options</h2>
              <ul className="option-tags">
                {product.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">You may also need</h2>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
