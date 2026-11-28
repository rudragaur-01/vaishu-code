import Image from "next/image";
import Link from "next/link";
import { brand, home, contact, telLink, whatsappLink } from "@/content/site";
import Icon from "./Icon";

// Gold quote card that sits across the top edge of the footer.
// tone="cream2" when the section above uses the darker cream background.
export default function CtaBand({ tone = "cream" }) {
  const { cta } = home;
  return (
    <section className={`cta-wrap cta-${tone}`}>
      <div className="container">
        <div className="cta-card">
          <Image src={brand.logoGold} alt="" width={420} height={207} className="cta-crest" aria-hidden="true" />
          <div className="cta-copy">
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <div className="cta-actions">
            <Link href={cta.buttonHref} className="btn btn-primary">
              {cta.buttonLabel}
            </Link>
            <a
              href={whatsappLink("Hi Vaishu Enterprises, I'd like a packaging quote.")}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" size={20} /> WhatsApp us
            </a>
            <a href={telLink()} className="cta-phone">
              <Icon name="phone" size={18} /> {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
