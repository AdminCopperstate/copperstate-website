const BULLETS = [
  'Emergency response and same-week mobilization available',
  'In-house fabrication for custom parts and assemblies',
  'Experienced with a wide range of OEM equipment brands',
  'Full documentation and as-built reporting on every job',
  'Licensed, insured, and safety-compliant field crews',
];

const STATS = [
  { value: '24/7', label: 'Emergency Response Available' },
  { value: '60+', label: 'Completed Projects' },
  { value: '80ft', label: 'Largest Clarifier Serviced' },
  { value: '20%', label: 'Avg. Energy Savings on Drive Upgrades' },
];

export default function Capability() {
  return (
    <section className="bg-ink py-20 md:py-28 border-t border-ink-line">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-copper" />
            <span className="text-copper-light text-[12px] font-bold tracking-[0.18em] uppercase">
              Our Reach
            </span>
          </div>
          <h2 className="text-cream text-4xl md:text-5xl leading-[1.02]">
            Nationwide Field Capability
          </h2>
          <p className="mt-5 text-graphite text-[15px] leading-relaxed normal-case max-w-md">
            From emergency call-outs to multi-week renovations, Copperstate mobilizes
            experienced field crews wherever the equipment is — municipal plants,
            industrial facilities, and remote installations alike.
          </p>
          <ul className="mt-7 space-y-3">
            {BULLETS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-cream/90 text-[14px] normal-case">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-copper shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-px bg-ink-line/40 border border-ink-line/40">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-ink-soft p-7">
              <div className="text-copper-light font-display text-4xl md:text-[42px] leading-none">
                {stat.value}
              </div>
              <div className="mt-2.5 text-graphite text-[11px] tracking-[0.08em] uppercase normal-case leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
