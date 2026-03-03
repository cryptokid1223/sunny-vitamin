import { Hero } from "@/components/home/Hero";
import { SocialProofBar } from "@/components/home/SocialProofBar";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ComparisonTable } from "@/components/home/ComparisonTable";
import { RewardsTeaser } from "@/components/home/RewardsTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <div className="space-y-0">
      <Hero />
      <SocialProofBar />
      <ProductShowcase />
      <HowItWorks />
      <ComparisonTable />
      <RewardsTeaser />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}

