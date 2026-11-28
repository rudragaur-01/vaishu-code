import Image from "next/image";
import Link from "next/link";
import { brand, contact, nav, footer, categories, telLink, whatsappLink } from "@/content/site";
import Icon from "./Icon";

const promises = [
  { icon: "box", title: "Low MOQ", text: "Start from 1,000 pcs" },
  { icon: "pen", title: "Free design help", text: "On bulk orders" },
  { icon: "truck", title: "Pan-India delivery", text: "Shipped to your door" },
  { icon: "clock", title: "Quote in 24 hours", text: "On WhatsApp or call" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <ul className="footer-promises">
          {promises.map((p) => (
            <li key={p.title}>
              <span className="promise-icon">
                <Icon name={p.icon} size={22} />
              </span>
              <span>
                <strong>{p.title}</strong>
                <small>{p.text}</small>
              </span>
            </li>
          ))}
        </ul>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo" aria-label={`${brand.name} home`}>
              <Image src={brand.logoGold} alt="" width={180} height={89} />
            </Link>
            <p className="footer-name">{brand.name}</p>
            <p>{footer.text}</p>
            <div className="footer-social">
              <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Icon name="instagram" size={20} />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <Icon name="whatsapp" size={20} />
              </a>
              <a href={telLink()} aria-label="Call us">
                <Icon name="phone" size={20} />
              </a>
              <a href={`mailto:${contact.email}`} aria-label="Email us">
                <Icon name="mail" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Shop</h2>
            <ul className="footer-list">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Company</h2>
            <ul className="footer-list">
              {nav.slice(2).map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/enquiry">Enquiry list</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Get in touch</h2>
            <ul className="footer-list footer-contact">
              <li>
                <Icon name="phone" size={18} />
                <a href={telLink()}>{contact.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={18} />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <Icon name="clock" size={18} />
                <span>{contact.hours}</span>
              </li>
              <li>
                <Icon name="pin" size={18} />
                <span>{contact.address.join(", ")}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{footer.copyright}</p>
          <p className="footer-promise">{brand.promise}</p>
        </div>
      </div>
    </footer>
  );
}
