import Image from "next/image";
import { home } from "@/content/site";
import Icon from "./Icon";

export default function ProcessSteps() {
  return (
    <section className="section section-cream">
      <div className="container">
        <div className="section-head center">
          <h2 className="section-title">{home.processTitle}</h2>
          <p className="section-text">{home.processText}</p>
        </div>
        <ol className="process">
          {home.process.map((step, i) => (
            <li key={step.title} className="step">
              <div className="step-img">
                <Image src={step.image} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" />
                <span className="step-num">Step {i + 1}</span>
              </div>
              <div className="step-body">
                <span className="step-icon">
                  <Icon name={step.icon} size={24} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
