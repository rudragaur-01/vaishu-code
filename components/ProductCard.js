import Image from "next/image";
import Link from "next/link";
import { getCategory, settings, formatPrice, formatQty } from "@/content/site";
import AddToEnquiry from "./AddToEnquiry";
import Icon from "./Icon";

export default function ProductCard({ product }) {
  const category = getCategory(product.category);
  const href = `/products/${product.slug}`;

  return (
    <article className="pcard">
      <Link href={href} className="pcard-media" tabIndex={-1} aria-hidden="true">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
        />
        {product.badge && <span className="badge">{product.badge}</span>}
        <span className="pcard-view">View details</span>
      </Link>

      <div className="pcard-body">
        {category && <p className="pcard-cat">{category.name}</p>}
        <h3 className="pcard-title">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="pcard-desc">{product.summary}</p>

        <ul className="pcard-meta">
          <li>
            <Icon name="box" size={16} /> MOQ {formatQty(product.moq)} pcs
          </li>
          <li>
            <Icon name="print" size={16} /> Custom print
          </li>
        </ul>

        <div className="pcard-foot">
          {settings.showPrices && product.price ? (
            <p className="pcard-price">
              <span>Starting at</span>
              <strong>
                {formatPrice(product.price)}
                <small>/pc</small>
              </strong>
            </p>
          ) : (
            <p className="pcard-price">
              <span>Price</span>
              <strong className="ask">On request</strong>
            </p>
          )}
          <AddToEnquiry slug={product.slug} moq={product.moq} compact />
        </div>
      </div>
    </article>
  );
}
