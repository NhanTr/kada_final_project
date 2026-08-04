import { pricingContent } from "../../../content/pricing";
import { PricingCard } from "./pricing-card";

export function PricingPlans() {
  return (
    <section className="pricing-plans" aria-label="Các gói dịch vụ">
      <div className="container pricing-grid">
        {pricingContent.plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>
      <p className="pricing-note container">{pricingContent.note}</p>
    </section>
  );
}
