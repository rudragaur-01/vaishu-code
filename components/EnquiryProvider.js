"use client";

/*
 * The enquiry list works like a shopping cart: products + quantities,
 * saved in the browser. Today it is sent on WhatsApp for a quote.
 * Later, the same list can be passed to a payment checkout.
 */
import { createContext, useContext, useEffect, useState } from "react";

const EnquiryContext = createContext(null);
const STORAGE_KEY = "vaishu-enquiry";

export default function EnquiryProvider({ children }) {
  const [items, setItems] = useState([]); // [{ slug, qty }]
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) setItems(saved);
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const add = (slug, qty) =>
    setItems((list) => {
      const found = list.find((i) => i.slug === slug);
      if (found) return list.map((i) => (i.slug === slug ? { ...i, qty: Math.max(i.qty, qty) } : i));
      return [...list, { slug, qty }];
    });

  const update = (slug, qty) =>
    setItems((list) => list.map((i) => (i.slug === slug ? { ...i, qty } : i)));

  const remove = (slug) => setItems((list) => list.filter((i) => i.slug !== slug));

  const clear = () => setItems([]);

  return (
    <EnquiryContext.Provider value={{ items, add, update, remove, clear, count: items.length, loaded }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export const useEnquiry = () => useContext(EnquiryContext);
