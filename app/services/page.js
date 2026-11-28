import Image from "next/image";
import { services, home } from "@/content/site";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Customisation & services",
  description: services.text,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title={services.title} text={services.text} crumbs={[{ label: "Customisation" }]} />

      <section className="section">
        <div className="container service-list">
          {services.list.map((s) => (
            <article key={s.title} className="service">
              <div className="service-img">
                <Image src={s.image} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" />
              </div>
              <div className="service-body">
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <ul className="tick-list">
                  {s.points.map((pt) => (
                    <li key={pt}>
                      <Icon name="check" size={18} /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-maroon pattern">
        <div className="container">
          <div className="section-head center">
            <h2 className="section-title">{home.customiseTitle}</h2>
            <p className="section-text">{home.customiseText}</p>
          </div>
          <div className="custom-grid">
            {home.customise.map((c) => (
              <div key={c.title} className="custom-item">
                <span className="custom-icon">
                  <Icon name={c.icon} size={26} />
                </span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2 className="section-title">{services.finishesTitle}</h2>
          </div>
          <ul className="finishes">
            {services.finishes.map((f) => (
              <li key={f.name}>
                <strong>{f.name}</strong>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />
      <CtaBand tone="cream2" />
    </>
  );
}
