import Image from "next/image";
import { work, contact } from "@/content/site";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Our work",
  description: "Cups, glasses, food boxes, jars and cartons we've made for cafés and brands.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="Our work"
        text="Cups, glasses, food boxes, jars and cartons we've made for cafés, bakeries and brands."
        crumbs={[{ label: "Our work" }]}
      />

      <section className="section">
        <div className="container work-grid">
          {work.map((w) => (
            <figure key={w.title + w.client} className="work-item">
              <div className="work-img">
                <Image src={w.image} alt={`${w.title} for ${w.client}`} fill sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 25vw" />
              </div>
              <figcaption>
                <strong>{w.title}</strong>
                <span>{w.client}</span>
                <span className="tags">
                  {w.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="container center-row">
          <a href={contact.instagram} target="_blank" rel="noreferrer" className="btn btn-insta">
            <Icon name="instagram" size={20} /> See more on Instagram
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
