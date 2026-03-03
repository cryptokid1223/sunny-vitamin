import { SectionWrapper } from "@/components/ui/SectionWrapper";

const steps = [
  {
    title: "Scoop or tear",
    description:
      "One scoop from the tub, or tear open a travel pouch. Mix into any drink.",
    emoji: "🥄",
  },
  {
    title: "Sip and smile",
    description:
      "Natural berry flavor that kids actually enjoy. No bribery required.",
    emoji: "😊",
  },
  {
    title: "Track and earn",
    description:
      "Mark each day in the Sunny Tracker. Hit your goal and pick a surprise toy.",
    emoji: "⭐",
  },
];

export function HowItWorks() {
  return (
    <SectionWrapper className="bg-white" >
      <div id="how-it-works" className="page-container space-y-10">
        <div className="text-center">
          <h2 className="font-heading text-3xl text-navy-900 md:text-4xl">
            Three steps to happier, healthier kids.
          </h2>
        </div>
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-sun-100 md:block" />
          <div className="relative grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="space-y-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sun-100 text-base font-semibold text-navy-900">
                  {index + 1}
                </div>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-cream-100 text-3xl">
                  {step.emoji}
                </div>
                <h3 className="font-heading text-lg text-navy-900">
                  {step.title}
                </h3>
                <p className="text-sm text-warm-gray">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

