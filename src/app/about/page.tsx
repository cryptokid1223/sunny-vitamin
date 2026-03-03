export default function AboutPage() {
  return (
    <div className="section bg-cream-50">
      <div className="page-container space-y-12">
        <section className="space-y-3">
          <h1 className="font-accent text-3xl text-navy-900 md:text-4xl">
            We&apos;re parents first. Scientists second.
          </h1>
          <p className="max-w-2xl text-sm text-warm-gray md:text-base">
            We started Sunny Vitamin because we couldn&apos;t find a kids vitamin
            that met our standards.
          </p>
        </section>

        <section className="grid gap-8 md:grid-cols-[0.9fr,1.1fr] md:items-start">
          <div className="flex h-72 items-center justify-center rounded-[32px] bg-cream-100 text-5xl">
            👨‍👩‍👧
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-navy-900 md:text-base">
            <p>
              Like most parents, we assumed all kids vitamins were basically the
              same. Then we read the labels. Gummy vitamins loaded with 3–4
              grams of sugar. Artificial dyes. Ingredients we couldn&apos;t
              pronounce. We knew there had to be a better way.
            </p>
            <p>
              We spent 18 months working with pediatricians and nutritionists to
              develop a vitamin powder that&apos;s clean, effective, and — this was
              the hard part — something kids actually enjoy. No gummies, no
              tricks, no junk. Just science-backed nutrition in a format that
              fits into real family life.
            </p>
            <p>
              The rewards program came from our own experience. Our kids needed
              motivation to build the habit. So we thought: what if every month
              of consistency earned them something special? That&apos;s how Sunny
              Rewards was born.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-heading text-2xl text-navy-900 md:text-3xl">
            What we believe
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <ValueCard
              icon="🌿"
              title="Radically Clean"
              description="Every ingredient earns its place. If it doesn’t benefit your child, it doesn’t go in the formula."
            />
            <ValueCard
              icon="🔬"
              title="Science-Led"
              description="Formulated with pediatricians. Tested by third-party labs. We publish our results because we have nothing to hide."
            />
            <ValueCard
              icon="😋"
              title="Kid-Approved"
              description="We tested dozens of flavor combinations before landing on three that kids genuinely love. No bribing necessary."
            />
            <ValueCard
              icon="🎁"
              title="Habit-Building"
              description="Our rewards program turns daily vitamins from a chore into something kids look forward to."
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-heading text-2xl text-navy-900 md:text-3xl">
            Meet the team
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <TeamCard
              name="Alex Rivera"
              title="Co-founder &amp; CEO"
              blurb="Parent of two, former CPG operator obsessed with building better-for-you brands."
            />
            <TeamCard
              name="Dr. Maya Patel"
              title="Pediatric Advisor"
              blurb="Board-certified pediatrician focused on preventative health and nutrition."
            />
            <TeamCard
              name="Jordan Lee"
              title="Head of Product"
              blurb="Formulation nerd who loves turning complex science into simple rituals."
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function ValueCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <article className="flex gap-3 rounded-card bg-white p-4 shadow-subtle">
      <div className="flex h-10 w-10 items-center justify-center rounded-[18px] bg-cream-100 text-xl">
        {icon}
      </div>
      <div>
        <h3 className="font-heading text-base text-navy-900">{title}</h3>
        <p className="mt-1 text-sm text-warm-gray">{description}</p>
      </div>
    </article>
  );
}

function TeamCard({
  name,
  title,
  blurb,
}: {
  name: string;
  title: string;
  blurb: string;
}) {
  return (
    <article className="space-y-3 rounded-card bg-white p-4 text-sm shadow-subtle">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-100 text-lg">
        🙂
      </div>
      <div>
        <p className="font-heading text-base text-navy-900">{name}</p>
        <p className="text-xs text-warm-gray" dangerouslySetInnerHTML={{ __html: title }} />
      </div>
      <p className="text-sm text-warm-gray">{blurb}</p>
    </article>
  );
}

