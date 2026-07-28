const POINTS = [
  {
    title: 'Specialists, Not Generalists',
    description:
      'Copperstate focuses exclusively on water and wastewater treatment mechanical systems. We know the equipment, the failure modes, and what a well-executed repair looks like — because we do this work every day.',
  },
  {
    title: 'Self-Performing Field Crew',
    description:
      'Our own technicians perform every project. No subcontractors, no hand-offs. That means consistent quality, clear accountability, and a team that takes ownership of every job from mobilization to sign-off.',
  },
  {
    title: 'Fabrication Capability In-House',
    description:
      "When parts don't exist off the shelf, we make them. Custom stainless center columns, drop-in drive adapters, and one-off structural components are built in our Queen Creek facility.",
  },
  {
    title: 'Proven Across the Country',
    description:
      'From Arizona to Florida to Ohio to Missouri — Copperstate has completed major mechanical projects at municipal water reclamation facilities, industrial plants, and utility-operated systems nationwide.',
  },
  {
    title: 'Energy Savings You Can Measure',
    description:
      'Our belt-to-direct-drive upgrade program has delivered up to 20% reductions in power consumption for plant operators — with less maintenance overhead and quieter, more reliable operation.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-ink py-20 md:py-28 border-t border-ink-line">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[minmax(0,1fr)_1.4fr] gap-14">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-copper" />
            <span className="text-copper-light text-[12px] font-bold tracking-[0.18em] uppercase">
              Why Copperstate
            </span>
          </div>
          <h2 className="text-cream text-4xl md:text-5xl leading-[1.02]">
            The Difference Is in the Field
          </h2>
          <p className="mt-5 text-graphite text-[15px] leading-relaxed normal-case max-w-sm">
            We don&rsquo;t subcontract the work. Our team shows up, does the job, and backs it.
          </p>
        </div>

        <div className="divide-y divide-ink-line">
          {POINTS.map((point) => (
            <div key={point.title} className="py-6 first:pt-0">
              <h3 className="font-display text-cream text-lg tracking-tight">{point.title}</h3>
              <p className="mt-2 text-graphite text-[14px] leading-relaxed normal-case max-w-2xl">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
