const CATEGORIES = [
  {
    num: '01',
    title: 'Clarifiers',
    description: 'Drive rebuilds, R&I, structural restoration, drive retrofits — 60ft to 80ft units',
  },
  {
    num: '02',
    title: 'Blowers',
    description: 'Inspection, rebuild, new supply, and belt-to-direct-drive upgrades across major brands',
  },
  {
    num: '03',
    title: 'Oxidation Ditches',
    description: 'Full ditch renovation, brush aerator replacement, gear drive removal and install, foundation repair',
  },
  {
    num: '04',
    title: 'Disc Filters',
    description: 'Bearing rebuild, chain drive retrofit, filter panel replacement, I&C upgrades, process optimization',
  },
  {
    num: '05',
    title: 'Bar Screens',
    description: 'Mechanical cleaning systems, drive repair, headworks screening equipment service',
    featured: true,
  },
];

export default function Equipment() {
  return (
    <section id="equipment" className="bg-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-copper" />
          <span className="text-copper-dark text-[12px] font-bold tracking-[0.18em] uppercase">
            Equipment We Serve
          </span>
        </div>
        <h2 className="text-ink text-4xl md:text-5xl leading-[1.02] max-w-2xl">
          Five Core Equipment Categories
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-ink-line/20">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.num}
              className={`p-6 pb-8 flex flex-col min-h-[220px] ${
                cat.featured ? 'bg-ink-soft border-b-2 border-b-copper' : 'bg-ink'
              }`}
            >
              <span className="text-copper-light font-display text-sm">{cat.num}</span>
              <h3 className="mt-6 font-display text-cream text-xl leading-tight">{cat.title}</h3>
              <p className="mt-3 text-graphite text-[13.5px] leading-relaxed normal-case">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
