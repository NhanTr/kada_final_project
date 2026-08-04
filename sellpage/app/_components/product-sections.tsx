import Link from "next/link";

import { homeContent } from "../../content/home";

export function FeaturesSection() {
  const { features } = homeContent;

  return (
    <section id="tinh-nang" className="home-section features-section" aria-labelledby="features-title">
      <div className="container">
        <div className="home-section-heading">
          <span className="section-kicker">{features.kicker}</span>
          <h2 id="features-title">{features.title}</h2>
        </div>
        <div className="feature-grid">
          {features.items.map((feature, index) => (
            <article key={feature.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
        <div className="features-pricing-action">
          <p>{features.pricingAction.description}</p>
          <Link className="button button-primary" href={features.pricingAction.href}>
            {features.pricingAction.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SolutionsSection() {
  const { solutions } = homeContent;

  return (
    <section className="home-section solutions-section" aria-labelledby="solutions-title">
      <div className="container">
        <div className="home-section-heading">
          <span className="section-kicker">{solutions.kicker}</span>
          <h2 id="solutions-title">{solutions.title}</h2>
        </div>
        <div className="solution-grid">
          {solutions.items.map((solution) => (
            <article key={solution.title}>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
