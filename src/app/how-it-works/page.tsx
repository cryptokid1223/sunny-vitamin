import { HowItWorks } from "@/components/home/HowItWorks";
import { Button } from "@/components/ui/Button";

const ingredientBadges = [
  "Vitamin A",
  "Vitamin B6",
  "Vitamin B12",
  "Vitamin C",
  "Vitamin D3",
  "Vitamin E",
  "Vitamin K",
  "Folate",
  "Iron",
  "Zinc",
  "Calcium",
  "Magnesium",
  "Probiotics",
  "Omega-3",
  "Biotin",
];

export default function HowItWorksPage() {
  return (
    <div className="bg-cream-50">
      <section className="section">
        <div className="page-container grid gap-10 md:grid-cols-[1.2fr,0.8fr] md:items-center">
          <div className="space-y-4">
            <h1 className="font-heading text-3xl text-navy-900 md:text-4xl">
              How Sunny Vitamin Works
            </h1>
            <p className="max-w-xl text-sm text-warm-gray md:text-base">
              From scoop to smile in three simple steps. We designed Sunny
              Vitamin to fit seamlessly into busy mornings, after-school
              snacktime, and everything in between.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-40 w-64 items-center justify-center rounded-[32px] bg-cream-100 text-5xl">
              ☀️
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <HowItWorks />
        <div className="page-container mt-8 grid gap-8 md:grid-cols-3">
          <StepDetail
            title="Scoop or tear"
            body="Start with one serving from either the Sunny Tub or a Travel Pack. The powder is pre-measured, so there’s no guesswork — just scoop or tear, then add it to 6–8 ounces of water, juice, or a smoothie."
          />
          <StepDetail
            title="Sip and smile"
            body="Give the cup a quick stir or shake until the powder dissolves. We spent countless rounds perfecting a flavor that’s bright, fruity, and never syrupy, so kids are genuinely excited to drink it."
          />
          <StepDetail
            title="Track and earn"
            body="Mark the day complete in your Sunny tracker. Every checkmark moves your child closer to unlocking their monthly reward — transforming vitamins from a chore into a daily win."
          />
        </div>
      </section>

      <section className="section bg-cream-50">
        <div className="page-container space-y-6">
          <h2 className="font-heading text-2xl text-navy-900 md:text-3xl">
            What&apos;s in every scoop
          </h2>
          <p className="max-w-xl text-sm text-warm-gray md:text-base">
            Each serving of Sunny Vitamin delivers a balanced blend of 15
            essential vitamins and minerals chosen with pediatric experts.
          </p>
          <div className="flex flex-wrap gap-2">
            {ingredientBadges.map((label) => (
              <span
                key={label}
                className="rounded-full bg-cream-100 px-3 py-1 text-xs text-navy-900"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="page-container space-y-8">
          <h2 className="font-heading text-2xl text-navy-900 md:text-3xl">
            Rewards that keep them motivated
          </h2>
          <div className="grid gap-6 md:grid-cols-4">
            <RewardStep
              title="Take vitamins"
              description="Each day your child finishes their drink, you mark it complete in the tracker."
              emoji="📅"
            />
            <RewardStep
              title="Watch progress grow"
              description="Streaks, progress bars, and milestones make consistency visible and fun."
              emoji="📊"
            />
            <RewardStep
              title="Hit 25 days"
              description="Complete at least 25 days in a month to unlock that month’s reward."
              emoji="⭐"
            />
            <RewardStep
              title="Pick a toy"
              description="Your child chooses a surprise toy that ships free with your next order."
              emoji="🎁"
            />
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 md:py-20">
        <div className="page-container flex flex-col items-center gap-4 text-center text-cream-50">
          <h2 className="font-heading text-2xl md:text-3xl">
            Ready to start?
          </h2>
          <p className="max-w-xl text-sm text-warm-gray md:text-base">
            Choose your format, pick a flavor, and turn vitamin time into the
            brightest part of their day.
          </p>
          <Button size="lg">
            <a href="/products">Shop Now</a>
          </Button>
        </div>
      </section>
    </div>
  );
}

function StepDetail({ title, body }: { title: string; body: string }) {
  return (
    <article className="space-y-2 rounded-card bg-cream-50 p-4 text-sm shadow-subtle">
      <h3 className="font-heading text-base text-navy-900">{title}</h3>
      <p className="text-sm text-warm-gray">{body}</p>
    </article>
  );
}

function RewardStep({
  title,
  description,
  emoji,
}: {
  title: string;
  description: string;
  emoji: string;
}) {
  return (
    <article className="space-y-2 rounded-card bg-cream-50 p-4 text-sm shadow-subtle">
      <div className="flex h-10 w-10 items-center justify-center rounded-[18px] bg-cream-100 text-xl">
        {emoji}
      </div>
      <h3 className="font-heading text-base text-navy-900">{title}</h3>
      <p className="text-sm text-warm-gray">{description}</p>
    </article>
  );
}

