"use client";

import { useState } from "react";
import Link from "next/link";
import { useEnquiry } from "./EnquiryProvider";
import { formatQty } from "@/content/site";
import Icon from "./Icon";

// compact = small icon button on product cards
// full    = quantity picker + button on the product page
export default function AddToEnquiry({ slug, moq, compact = false }) {
  const { items, add, update } = useEnquiry();
  const [qty, setQty] = useState(moq);
  const inList = items.some((i) => i.slug === slug);

  if (compact) {
    return inList ? (
      <Link href="/enquiry" className="card-add is-added">
        <Icon name="check" size={18} /> Added · View list
      </Link>
    ) : (
      <button type="button" className="card-add" onClick={() => add(slug, moq)}>
        <Icon name="plus" size={18} /> Add to enquiry
      </button>
    );
  }

  const step = moq >= 1000 ? 500 : 100;

  return (
    <div className="add-full">
      <label className="qty-label" htmlFor="qty">
        Quantity <span>(minimum {formatQty(moq)} pcs)</span>
      </label>
      <div className="add-row">
        <div className="qty">
          <button type="button" onClick={() => setQty(Math.max(moq, qty - step))} aria-label="Decrease quantity">
            <Icon name="minus" size={18} />
          </button>
          <input
            id="qty"
            type="number"
            min={moq}
            step={step}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value) || moq)}
            onBlur={() => setQty(Math.max(moq, qty))}
          />
          <button type="button" onClick={() => setQty(qty + step)} aria-label="Increase quantity">
            <Icon name="plus" size={18} />
          </button>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => (inList ? update(slug, Math.max(moq, qty)) : add(slug, Math.max(moq, qty)))}
        >
          <Icon name="list" size={20} />
          {inList ? "Update enquiry list" : "Add to enquiry list"}
        </button>
      </div>
      {inList && (
        <p className="added-note" role="status">
          <Icon name="check" size={18} /> Added.{" "}
          <Link href="/enquiry">View your enquiry list</Link>
        </p>
      )}
    </div>
  );
}
