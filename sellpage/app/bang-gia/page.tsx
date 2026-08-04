import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { siteContent } from "../../content/site";
import { PricingFinalAction } from "./_components/pricing-final-action";
import { PricingHero } from "./_components/pricing-hero";
import { PricingPlans } from "./_components/pricing-plans";

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <SiteHeader status={siteContent.brand.status.pricing} />
      <main>
        <PricingHero />
        <PricingPlans />
        <PricingFinalAction />
      </main>
      <SiteFooter />
    </div>
  );
}
