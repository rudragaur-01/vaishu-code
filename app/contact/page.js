import { contact, contactPage, categories, getProduct, telLink, whatsappLink } from "@/content/site";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Contact & quotes",
  description: contactPage.text,
};

export default async function ContactPage({ searchParams }) {
  const { product } = await searchParams;
  const selected = getProduct(product);

  return (
    <>
      <PageHero title={contactPage.title} text={contactPage.text} crumbs={[{ label: "Contact" }]} />

      <section className="section">
        <div className="container contact-grid">
          <div className="form-card">
            <h2>Tell us what you need</h2>
            <ContactForm
              categories={categories.map((c) => c.name)}
              quantities={contactPage.quantities}
              initialProduct={selected?.name || ""}
              note={contactPage.formNote}
            />
          </div>

          <aside className="contact-card pattern" aria-label="Contact details">
            <h2>Talk to us directly</h2>
            <ul>
              <li>
                <Icon name="phone" />
                <div>
                  <span>Call us</span>
                  <a href={telLink()}>{contact.phone}</a>
                </div>
              </li>
              <li>
                <Icon name="whatsapp" />
                <div>
                  <span>WhatsApp</span>
                  <a href={whatsappLink()} target="_blank" rel="noreferrer">
                    Start a chat
                  </a>
                </div>
              </li>
              <li>
                <Icon name="mail" />
                <div>
                  <span>Email</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </li>
              <li>
                <Icon name="instagram" />
                <div>
                  <span>Instagram</span>
                  <a href={contact.instagram} target="_blank" rel="noreferrer">
                    {contact.instagramHandle}
                  </a>
                </div>
              </li>
              <li>
                <Icon name="pin" />
                <div>
                  <span>Workshop</span>
                  <p>{contact.address.join(", ")}</p>
                  <a href={contact.mapLink} target="_blank" rel="noreferrer">
                    Open in Google Maps
                  </a>
                </div>
              </li>
              <li>
                <Icon name="clock" />
                <div>
                  <span>Hours</span>
                  <p>{contact.hours}</p>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container faq-wrap">
          <h2 className="section-title">{contactPage.faqsTitle}</h2>
          <div className="faqs">
            {contactPage.faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
