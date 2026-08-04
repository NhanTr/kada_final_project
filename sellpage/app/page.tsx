import type { Metadata } from "next";

import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { siteContent } from "../content/site";
import { HomeHero } from "./_components/home-hero";
import { ProblemSection, WorkflowSection } from "./_components/operation-sections";
import { PilotSection } from "./_components/pilot-section";
import { FeaturesSection, SolutionsSection } from "./_components/product-sections";

export const metadata: Metadata = {
  title: "Giải pháp vận hành F&B | AIPay",
  description:
    "Kết nối order, bếp, thanh toán, kho và báo cáo để quán F&B vận hành trên một dòng dữ liệu có thể kiểm tra.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="home-page">
      <SiteHeader status={siteContent.brand.status.home} />
      <main>
        <HomeHero />
        <ProblemSection />
        <WorkflowSection />
        <FeaturesSection />
        <SolutionsSection />
        <PilotSection />
      </main>
      <SiteFooter />
    </div>
  );
}
