import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <h1 className="section-title">This page isn't here.</h1>
        <p>The link may be old or mistyped. Browse our packaging or get in touch.</p>
        <div className="btn-row center-row">
          <Link href="/products" className="btn btn-primary">
            Browse the shop
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
