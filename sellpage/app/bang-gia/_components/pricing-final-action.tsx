import Link from "next/link";

import { pricingContent } from "../../../content/pricing";
import { siteContent } from "../../../content/site";

export function PricingFinalAction() {
  const { finalAction } = pricingContent;
  const { primaryAction } = siteContent;

  return (
    <section className="pricing-final-cta" aria-labelledby="pricing-cta-title">
      <div className="container pricing-final-inner">
        <div>
          <span>{finalAction.kicker}</span>
          <h2 id="pricing-cta-title">{finalAction.title}</h2>
          <p>{finalAction.description}</p>
        </div>
        <Link
          className="button button-light button-large"
          href={primaryAction.href}
        >
          {primaryAction.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
