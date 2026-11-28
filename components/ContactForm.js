"use client";

import { useState } from "react";
import { brand, contact, whatsappLink } from "@/content/site";
import Icon from "./Icon";

// No server needed: the form builds a message and opens WhatsApp with it.
export default function ContactForm({ categories, quantities, initialProduct, note }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const message = [
      `Hi ${brand.name}, I'd like a packaging quote.`,
      "",
      `Name: ${data.name}`,
      data.company && `Business: ${data.company}`,
      `Phone: ${data.phone}`,
      `Product: ${data.type}`,
      `Quantity: ${data.quantity}`,
      data.message && `Details: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(message), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Business name <span className="optional">(optional)</span>
          <input name="company" autoComplete="organization" />
        </label>
      </div>

      <label>
        Phone / WhatsApp number
        <input name="phone" type="tel" required autoComplete="tel" />
      </label>

      <div className="form-row">
        <label>
          What do you need?
          <select name="type" defaultValue={initialProduct || categories[0]}>
            {initialProduct && <option>{initialProduct}</option>}
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
            <option>Something else</option>
          </select>
        </label>
        <label>
          Quantity
          <select name="quantity" defaultValue={quantities[0]}>
            {quantities.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Tell us more <span className="optional">(optional)</span>
        <textarea name="message" rows={4} placeholder="Size, colours, print, deadline…" />
      </label>

      <button type="submit" className="btn btn-whatsapp">
        <Icon name="whatsapp" size={20} /> Send on WhatsApp
      </button>

      <p className="form-note" role="status">
        {sent ? (
          <>
            WhatsApp opened in a new tab with your details. If it didn't open, call us on{" "}
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>.
          </>
        ) : (
          note
        )}
      </p>
    </form>
  );
}
