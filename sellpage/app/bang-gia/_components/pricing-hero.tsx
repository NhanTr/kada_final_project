import { pricingContent } from "../../../content/pricing";

export function PricingHero() {
  const { hero } = pricingContent;

  return (
    <section className="pricing-hero" aria-labelledby="pricing-title">
      <div className="container pricing-hero-inner">
        <span className="pricing-kicker">
          <i aria-hidden="true" />
          {hero.kicker}
        </span>
        <h1 id="pricing-title">
          {hero.title}
          <br />
          <span>{hero.highlightedTitle}</span>
        </h1>
        <p>{hero.description}</p>
      </div>
    </section>
  );
}
