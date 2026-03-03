export function SocialProofBar() {
  const items = [
    "★★★★★ \"My kids fight over who takes theirs first\" — Sarah M.",
    "★★★★★ \"Finally a vitamin with no junk\" — David K.",
    "★★★★★ \"The travel packs are genius\" — Amanda S.",
    "★★★★★ \"My son loves earning his monthly toy\" — Chris M.",
  ];

  return (
    <section className="bg-navy-900 py-3 text-xs text-cream-100">
      <div className="overflow-hidden">
        <div className="marquee gap-8 px-4">
          {[...items, ...items].map((text, idx) => (
            <span key={idx} className="whitespace-nowrap">
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

