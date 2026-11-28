"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand, contact, nav, usps, telLink } from "@/content/site";
import { useEnquiry } from "./EnquiryProvider";
import Icon from "./Icon";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useEnquiry();

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <ul className="topbar-usps">
            {usps.map((u) => (
              <li key={u}>
                <Icon name="check" size={16} /> {u}
              </li>
            ))}
          </ul>
          <div className="topbar-contact">
            <a href={telLink()}>
              <Icon name="phone" size={16} /> {contact.phone}
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={16} /> {contact.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label={`${brand.name} home`}>
            <Image src={brand.logo} alt="" width={100} height={52} className="brand-logo" preload />
            <span className="brand-text">
              <span className="brand-name">{brand.name}</span>
              <span className="brand-tag">{brand.tagline}</span>
            </span>
          </Link>

          <nav id="site-nav" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <Link href="/enquiry" className="enquiry-link" aria-label={`Enquiry list, ${count} items`}>
              <Icon name="list" size={22} />
              <span className="enquiry-label">Enquiry</span>
              {count > 0 && <span className="enquiry-count">{count}</span>}
            </Link>
            <Link href="/contact" className="btn btn-gold btn-small header-quote">
              Get a quote
            </Link>
            <button
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen(!open)}
            >
              <span className="menu-bars" aria-hidden="true" />
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
