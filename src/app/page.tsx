import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProductPreview } from "@/components/home/ProductPreview";
import { Ingredients } from "@/components/home/Ingredients";
import { RewardTeaser } from "@/components/home/RewardTeaser";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <div className="space-y-16 pb-10">
      <Hero />
      <HowItWorks />
      <ProductPreview />
      <Ingredients />
      <RewardTeaser />
      <Testimonials />
    </div>
  );
}

