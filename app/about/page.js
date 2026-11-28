import Image from "next/image";
import { about, home } from "@/content/site";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";

export const metadata = {
  title: "About us",
  description: about.intro,
};

const valueIcons = ["print", "leaf", "spark"];

export default function AboutPage() {
  return (
    <>
      <PageHero title={about.title} text={about.intro} crumbs={[{ label: "About" }]} />

      <section className="section">
        <div className="container about-grid">
          <div className="about-img">
            <Image src={about.image} alt="Our team making boxes in the workshop" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="about-story">
            {about.story.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container">
          <dl className="stats">
            {home.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head center">
            <h2 className="section-title">Custom. Sustainable. Luxurious.</h2>
          </div>
          <div className="values">
            {about.values.map((v, i) => (
              <div key={v.title} className="value">
                <span className="custom-icon">
                  <Icon name={valueIcons[i] || "spark"} size={28} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-gallery">
          {about.gallery.map((src) => (
            <div key={src} className="about-gallery-img">
              <Image src={src} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
