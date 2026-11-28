"use client";

import Image from "next/image";
import Link from "next/link";
import {
  brand,
  enquiryPage,
  settings,
  getProduct,
  formatPrice,
  formatQty,
  whatsappLink,
} from "@/content/site";
import { useEnquiry } from "./EnquiryProvider";
import Icon from "./Icon";

export default function EnquiryList() {
  const { items, update, remove, clear, loaded } = useEnquiry();

  if (!loaded) return null;

  const rows = items
    .map((i) => ({ ...i, product: getProduct(i.slug) }))
    .filter((r) => r.product);

  if (rows.length === 0) {
    return (
      <div className="empty-state">
        <Icon name="box" size={48} />
        <p>{enquiryPage.empty}</p>
        <Link href="/products" className="btn btn-primary">
          Browse the shop
        </Link>
      </div>
    );
  }

  const estimate = rows.reduce((sum, r) => sum + (r.product.price || 0) * r.qty, 0);

  function send(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const lines = rows.map(
      (r, n) => `${n + 1}. ${r.product.name} — ${formatQty(r.qty)} pcs`
    );
    const message = [
      `Hi ${brand.name}, I'd like a quote for:`,
      ...lines,
      "",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.city && `City: ${data.city}`,
      data.notes && `Notes: ${data.notes}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  return (
    <div className="enquiry-layout">
      <div>
        <ul className="enquiry-items">
          {rows.map(({ slug, qty, product }) => {
            const step = product.moq >= 1000 ? 500 : 100;
            return (
              <li key={slug} className="enquiry-item">
                <div className="enquiry-thumb">
                  <Image src={product.image} alt="" fill sizes="96px" />
                </div>
                <div className="enquiry-info">
                  <Link href={`/products/${slug}`} className="enquiry-name">
                    {product.name}
                  </Link>
                  <p>
                    MOQ {formatQty(product.moq)} pcs
                    {settings.showPrices && product.price ? ` · from ${formatPrice(product.price)}/pc` : ""}
                  </p>
                </div>
                <div className="qty qty-sm">
                  <button
                    type="button"
                    onClick={() => update(slug, Math.max(product.moq, qty - step))}
                    aria-label={`Decrease ${product.name} quantity`}
                  >
                    <Icon name="minus" size={16} />
                  </button>
                  <input
                    type="number"
                    min={product.moq}
                    step={step}
                    value={qty}
                    aria-label={`${product.name} quantity`}
                    onChange={(e) => update(slug, Number(e.target.value) || product.moq)}
                    onBlur={() => update(slug, Math.max(product.moq, qty))}
                  />
                  <button
                    type="button"
                    onClick={() => update(slug, qty + step)}
                    aria-label={`Increase ${product.name} quantity`}
                  >
                    <Icon name="plus" size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => remove(slug)}
                  aria-label={`Remove ${product.name}`}
                >
                  <Icon name="trash" size={20} />
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" className="text-btn" onClick={clear}>
          Clear list
        </button>
      </div>

      <form className="summary-card" onSubmit={send}>
        <h2>Request a quote</h2>
        <dl className="summary">
          <div>
            <dt>Products</dt>
            <dd>{rows.length}</dd>
          </div>
          <div>
            <dt>Total pieces</dt>
            <dd>{formatQty(rows.reduce((s, r) => s + r.qty, 0))}</dd>
          </div>
          {settings.showPrices && estimate > 0 && (
            <div className="summary-total">
              <dt>Estimated from</dt>
              <dd>{settings.currency}{Math.round(estimate).toLocaleString("en-IN")}</dd>
            </div>
          )}
        </dl>
        <p className="price-note">{enquiryPage.note}</p>

        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone / WhatsApp
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
        <label>
          City <span className="optional">(optional)</span>
          <input name="city" autoComplete="address-level2" />
        </label>
        <label>
          Notes <span className="optional">(optional)</span>
          <textarea name="notes" rows={3} placeholder="Sizes, print colours, deadline…" />
        </label>
        <button type="submit" className="btn btn-whatsapp btn-block">
          <Icon name="whatsapp" size={20} /> Send list on WhatsApp
        </button>
      </form>
    </div>
  );
}
