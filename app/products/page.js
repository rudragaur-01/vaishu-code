import Link from "next/link";
import { categories, products, productsIn, getCategory } from "@/content/site";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Shop packaging",
  description: "Custom printed cups, PET glasses, food boxes, cookie jars, sweet boxes, cartons and gift boxes.",
};

export default async function ProductsPage({ searchParams }) {
  const { category } = await searchParams;
  const active = getCategory(category);
  const list = active ? productsIn(active.slug) : products;

  return (
    <>
      <PageHero
        title={active ? active.name : "Shop packaging"}
        text={active ? active.summary : "Every product can be printed with your logo and made to your size. Add products to your enquiry list for a combined quote."}
        crumbs={active ? [{ label: "Shop", href: "/products" }, { label: active.name }] : [{ label: "Shop" }]}
      />

      <section className="section section-top-tight">
        <div className="container">
          <nav className="chips" aria-label="Filter by category">
            <Link href="/products" className="chip" aria-current={!active ? "page" : undefined}>
              All <span>{products.length}</span>
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/products?category=${c.slug}`}
                className="chip"
                aria-current={active?.slug === c.slug ? "page" : undefined}
              >
                {c.name} <span>{productsIn(c.slug).length}</span>
              </Link>
            ))}
          </nav>

          <p className="result-count">
            Showing {list.length} product{list.length === 1 ? "" : "s"}
          </p>

          <div className="product-grid">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
