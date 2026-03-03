export function ComparisonTable() {
  const rows = [
    {
      label: "Sugar per serving",
      sunny: "0g ✓",
      gummy: "3–4g ✗",
      powder: "1–2g",
    },
    {
      label: "Artificial colors",
      sunny: "None ✓",
      gummy: "Yes ✗",
      powder: "Some",
    },
    {
      label: "Vitamin count",
      sunny: "15 essential ✓",
      gummy: "8–10",
      powder: "10–12",
    },
    {
      label: "Third-party tested",
      sunny: "Yes ✓",
      gummy: "Rarely ✗",
      powder: "Sometimes",
    },
    {
      label: "Monthly toy reward",
      sunny: "Yes! ✓",
      gummy: "No ✗",
      powder: "No ✗",
    },
  ];

  return (
    <section className="section bg-white">
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-heading text-3xl text-navy-900 md:text-4xl">
            See the difference.
          </h2>
          <p className="text-sm text-warm-gray md:text-base">
            We believe you deserve to know exactly what&apos;s inside your
            child&apos;s vitamins — and what isn&apos;t.
          </p>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-cream-200 bg-cream-50">
          <table className="min-w-full text-sm">
            <thead className="bg-cream-100 text-left text-xs uppercase tracking-[0.16em] text-warm-gray">
              <tr>
                <th className="px-4 py-3 font-medium"> </th>
                <th className="px-4 py-3 font-medium text-navy-900">
                  Sunny Vitamin
                </th>
                <th className="px-4 py-3 font-medium">Typical gummy</th>
                <th className="px-4 py-3 font-medium">Typical powder</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={row.label}
                  className={idx % 2 === 0 ? "bg-cream-50" : "bg-cream-100/60"}
                >
                  <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-warm-gray">
                    {row.label}
                  </td>
                  <td className="border-l-4 border-sun-400 bg-cream-50 px-4 py-3 text-sm font-semibold text-navy-900">
                    {row.sunny}
                  </td>
                  <td className="px-4 py-3 text-sm text-warm-gray">
                    {row.gummy}
                  </td>
                  <td className="px-4 py-3 text-sm text-warm-gray">
                    {row.powder}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <DoctorCard
            name="Dr. Sarah Chen"
            title="Pediatrician"
            quote="Finally, a kids vitamin I can recommend without hesitation."
          />
          <DoctorCard
            name="Dr. Michael Torres"
            title="Nutritionist"
            quote="The ingredient transparency here is exactly what parents need."
          />
        </div>
      </div>
    </section>
  );
}

function DoctorCard({
  name,
  title,
  quote,
}: {
  name: string;
  title: string;
  quote: string;
}) {
  return (
    <article className="flex items-center gap-4 rounded-card bg-cream-100 p-5 shadow-subtle">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-200 text-sm font-semibold text-navy-900">
        Dr
      </div>
      <div>
        <p className="font-accent text-sm italic text-navy-900">“{quote}”</p>
        <p className="mt-2 text-xs font-medium text-navy-900">
          {name} · <span className="text-warm-gray">{title}</span>
        </p>
      </div>
    </article>
  );
}

