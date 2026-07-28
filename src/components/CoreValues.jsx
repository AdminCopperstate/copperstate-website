import { IconShield, IconHandshake, IconStar, IconMedal, IconCompass } from './Icons';

const VALUES = [
  {
    icon: IconShield,
    title: 'Safety First',
    description: 'Every crew member goes home the same way they arrived — safe, every time. No job is worth cutting that corner.',
  },
  {
    icon: IconHandshake,
    title: 'Ownership',
    description: "We treat every jobsite like it's our own equipment on the line — because our name is on the work when we leave.",
  },
  {
    icon: IconStar,
    title: 'Craftsmanship',
    description: 'Precision work, done right the first time. If it\u2019s worth doing, it\u2019s worth doing to spec.',
  },
  {
    icon: IconMedal,
    title: 'Integrity',
    description: 'We tell you what we found, what it costs, and why — before we start, not after.',
  },
  {
    icon: IconCompass,
    title: 'Partnership',
    description: "We're not a vendor you call once. We're the crew you call every time — and the one you recommend.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-ink py-20 md:py-28 border-t border-ink-line">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-copper" />
          <span className="text-copper-light text-[12px] font-bold tracking-[0.18em] uppercase">
            What We Stand On
          </span>
        </div>
        <h2 className="text-cream text-4xl md:text-5xl leading-[1.02] max-w-2xl">
          Core Values
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-ink-line/40 border border-ink-line/40">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="bg-ink-soft p-7 flex flex-col">
                <Icon className="text-copper-light mb-5" />
                <h3 className="font-display text-cream text-base leading-tight">{value.title}</h3>
                <p className="mt-2.5 text-graphite text-[13.5px] leading-relaxed normal-case">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
