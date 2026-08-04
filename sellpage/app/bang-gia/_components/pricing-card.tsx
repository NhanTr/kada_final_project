import Link from "next/link";

import type { PricingPlan } from "../../../content/pricing";

type PricingCardProps = {
  plan: PricingPlan;
};

export function PricingCard({ plan }: PricingCardProps) {
  const cardClassName = plan.featured
    ? "pricing-card is-featured"
    : "pricing-card";
  const buttonClassName = plan.featured
    ? "button plan-button button-primary"
    : "button plan-button button-secondary";
  const selectionHref = `/?goi=${encodeURIComponent(plan.name)}#dang-ky`;

  return (
    <article className={cardClassName}>
      {plan.badge ? <span className="popular-label">{plan.badge}</span> : null}

      <div className="plan-heading">
        <h2>{plan.name}</h2>
        <p>{plan.description}</p>
      </div>

      <div className="plan-price">
        <div>
          <strong>{plan.monthlyPrice}</strong>
          <span>/tháng</span>
        </div>
        <small>Phí triển khai một lần: {plan.implementationFee}</small>
        <span>{plan.limit}</span>
      </div>

      <Link className={buttonClassName} href={selectionHref}>
        Chọn gói {plan.name} <span aria-hidden="true">→</span>
      </Link>

      <div className="plan-divider" />
      <strong className="feature-title">Bao gồm:</strong>
      <ul className="plan-features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <span aria-hidden="true">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
