import Image from "next/image";
import Link from "next/link";
import {
  brand,
  contact,
  home,
  usps,
  categories,
  bestsellers,
  productsIn,
  whatsappLink,
} from "@/content/site";
import ProductCard from "@/components/ProductCard";
import ProcessSteps from "@/components/ProcessSteps";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";

export default function HomePage() {
  const { hero } = home;

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero pattern">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">{hero.title}</h1>
            <p className="hero-promise">{brand.promise}</p>
            <p className="hero-text">{hero.text}</p>
            <div className="btn-row">
              <Link href={hero.primaryCta.href} className="btn btn-gold">
                {hero.primaryCta.label}
              </Link>
              <a
                href={whatsappLink("Hi Vaishu Enterprises, I'd like to know more about your packaging.")}
                className="btn btn-outline-light"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={20} /> {contact.phone}
              </a>
            </div>
            <ul className="hero-usps">
              {usps.map((u) => (
                <li key={u}>
                  <Icon name="check" size={18} /> {u}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-collage" aria-label="Custom packaging examples">
            {hero.images.map((img, i) => (
              <figure key={img.src} className={`collage-item collage-${i + 1}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  preload={i === 0}
                  sizes={i === 0 ? "(max-width: 1023px) 60vw, 30vw" : "(max-width: 1023px) 40vw, 20vw"}
                />
              </figure>
            ))}
            <span className="collage-badge collage-badge-1">
              <Icon name="spark" size={18} /> {hero.badges[0]}
            </span>
            <span className="collage-badge collage-badge-2">
              <Icon name="print" size={18} /> {hero.badges[1]}
            </span>
          </div>
        </div>
      </section>

      {/* ── Clients marquee ── */}
      <section className="clients" aria-label={home.clientsTitle}>
        <p className="clients-title">{home.clientsTitle}</p>
        <div className="marquee">
          <div className="marquee-track">
            {[...home.clients, ...home.clients].map((name, i) => (
              <span key={i} className="marquee-item" aria-hidden={i >= home.clients.length}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2 className="section-title">{home.categoriesTitle}</h2>
            <p className="section-text">{home.categoriesText}</p>
          </div>
          <div className="cat-grid">
            {categories.map((c, i) => {
              const count = productsIn(c.slug).length;
              return (
                <Link key={c.slug} href={`/products?category=${c.slug}`} className="cat-tile">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes={i === 0 ? "(max-width: 1023px) 100vw, 40vw" : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 30vw"}
                  />
                  <span className="cat-count">
                    {count} product{count === 1 ? "" : "s"}
                  </span>
                  <span className="cat-info">
                    <span className="cat-name">{c.name}</span>
                    <span className="cat-summary">{c.summary}</span>
                    <span className="cat-cta">
                      Shop now <Icon name="arrow" size={18} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head row">
            <div>
              <h2 className="section-title">{home.bestsellersTitle}</h2>
              <p className="section-text">{home.bestsellersText}</p>
            </div>
            <Link href="/products" className="btn btn-outline">
              View all products
            </Link>
          </div>
          <div className="product-grid">
            {bestsellers().map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Customise everything ── */}
      <section className="section section-maroon custom-section">
        <div className="container custom-layout">
          <div className="custom-intro">
            <h2 className="section-title">{home.customiseTitle}</h2>
            <p className="section-text">{home.customiseText}</p>
            <div className="custom-photo">
              <Image src={home.customiseImage.src} alt={home.customiseImage.alt} fill sizes="(max-width: 1023px) 100vw, 35vw" />
              <span className="custom-photo-badge">
                <Icon name="spark" size={18} /> {home.customiseBadge}
              </span>
            </div>
            <Link href="/services" className="btn btn-gold">
              See all customisation options
            </Link>
          </div>
          <div className="custom-grid">
            {home.customise.map((c) => (
              <div key={c.title} className="custom-item">
                <span className="custom-icon">
                  <Icon name={c.icon} size={26} />
                </span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-band">
        <div className="container">
          <dl className="stats">
            {home.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2 className="section-title">{home.industriesTitle}</h2>
          </div>
          <div className="industry-grid">
            {home.industries.map((ind) => (
              <div key={ind.name} className="industry">
                <Image src={ind.image} alt="" fill sizes="(max-width: 700px) 50vw, 33vw" />
                <span className="industry-label">
                  <Icon name={ind.icon} size={22} /> {ind.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* ── Design service ── */}
      <section className="section">
        <div className="container promo">
          <div className="promo-visual">
            {home.designPromo.images.map((src, i) => (
              <div key={src} className={`promo-img promo-img-${i + 1}`}>
                <Image src={src} alt="" fill sizes="(max-width: 1023px) 60vw, 30vw" />
              </div>
            ))}
            <span className="promo-badge">
              <Icon name="pen" size={20} /> {home.designPromo.badge}
            </span>
          </div>
          <div className="promo-body">
            <h2 className="section-title">{home.designPromo.title}</h2>
            <p className="section-text">{home.designPromo.text}</p>
            <ul className="promo-points">
              {home.designPromo.points.map((p) => (
                <li key={p.title}>
                  <span className="promo-icon">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <span>
                    <strong>{p.title}</strong>
                    {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <a
                href={whatsappLink(home.designPromo.whatsappText)}
                className="btn btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={20} /> Send us your logo
              </a>
              <Link href={home.designPromo.cta.href} className="btn btn-outline">
                {home.designPromo.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Instagram ── */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head row">
            <div>
              <h2 className="section-title">{home.instagramTitle}</h2>
              <p className="section-text">{home.instagramText}</p>
            </div>
            <a href={contact.instagram} target="_blank" rel="noreferrer" className="btn btn-insta">
              <Icon name="instagram" size={20} /> Follow {contact.instagramHandle}
            </a>
          </div>
          <div className="insta-grid">
            {home.instagramPosts.map((post) => (
              <a key={post.src} href={contact.instagram} target="_blank" rel="noreferrer" className="insta-item">
                <Image src={post.src} alt={post.caption} fill sizes="(max-width: 639px) 80vw, (max-width: 1023px) 50vw, 25vw" />
                <span className="insta-play" aria-hidden="true">
                  <Icon name="play" size={18} />
                </span>
                <span className="insta-caption">
                  <Icon name="instagram" size={18} /> {post.caption}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials (scrolling left → right) ── */}
      <section className="section reviews">
        <div className="container">
          <div className="section-head center">
            <h2 className="section-title">{home.testimonialsTitle}</h2>
            <p className="section-text">{home.testimonialsText}</p>
          </div>
        </div>
        <div className="reviews-marquee">
          <div className="reviews-track">
            {[...home.testimonials, ...home.testimonials].map((t, i) => (
              <figure key={i} className="review" aria-hidden={i >= home.testimonials.length}>
                <span className="review-mark" aria-hidden="true">“</span>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="review-avatar" aria-hidden="true">
                    {t.role.charAt(0)}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
