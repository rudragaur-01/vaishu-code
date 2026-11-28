import Link from "next/link";

// Maroon title banner used at the top of every inner page.
// crumbs: [{ label, href }] — the last one is the current page.
export default function PageHero({ title, text, crumbs = [] }) {
  return (
    <section className="page-hero pattern">
      <div className="container">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              {crumbs.map((c, i) =>
                i === crumbs.length - 1 ? (
                  <li key={c.label} aria-current="page">
                    {c.label}
                  </li>
                ) : (
                  <li key={c.label}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                )
              )}
            </ol>
          </nav>
        )}
        <h1 className="page-title">{title}</h1>
        {text && <p className="page-lede">{text}</p>}
      </div>
    </section>
  );
}
