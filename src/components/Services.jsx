import { IconGearSun, IconDriveLink, IconCase, IconStar, IconRenovate, IconSupply } from './Icons';

const SERVICES = [
  {
    icon: IconGearSun,
    title: 'Inspection & Assessment',
    description:
      'Thorough mechanical evaluation of rotating equipment, drives, structural steel, and process systems — with written findings and a clear repair plan.',
    tags: ['Drive Audit', 'Structural Review', 'Condition Report'],
  },
  {
    icon: IconDriveLink,
    title: 'Drive Rebuild & Retrofit',
    description:
      'Complete disassembly, machining, parts procurement, and reassembly of clarifier, aerator, and filter drives. Belt-to-direct-drive conversions delivering up to 20% energy savings.',
    tags: ['Rebuild', 'Retrofit', 'Direct Drive'],
  },
  {
    icon: IconCase,
    title: 'Remove & Install',
    description:
      'Full R&I of blower skids, clarifier drives, brush aerators, and filter assemblies. Rigging, alignment, commissioning, and return to service included.',
    tags: ['Rigging', 'Alignment', 'Commissioning'],
    featured: true,
  },
  {
    icon: IconStar,
    title: 'Preventative Maintenance',
    description:
      'Scheduled PM programs for bearings, seals, lubrication systems, and rotating assemblies. Reduce unplanned downtime before it happens.',
    tags: ['Bearings & Seals', 'Lubrication', 'PM Agreements'],
  },
  {
    icon: IconRenovate,
    title: 'Renovation & Restoration',
    description:
      'Structural steel sandblasting and recoating, stainless steel fabrication, full mechanical renovation, and foundation repair on clarifiers and oxidation ditches.',
    tags: ['Sandblast & Recoat', 'Fabrication', 'Foundation Repair'],
  },
  {
    icon: IconSupply,
    title: 'New Equipment Supply',
    description:
      'Procurement and installation of new blowers, clarifier drives, aerators, and screen assemblies — including custom-engineered drop-in replacements.',
    tags: ['Procurement', 'Custom Engineering', 'Installation'],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-copper" />
          <span className="text-copper-dark text-[12px] font-bold tracking-[0.18em] uppercase">
            What We Do
          </span>
        </div>
        <h2 className="text-ink text-4xl md:text-5xl leading-[1.02] max-w-2xl">
          Full-Scope Mechanical Services
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-line/20 border border-ink-line/20">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`bg-cream p-7 flex flex-col ${
                  service.featured ? 'border-t-2 border-t-copper' : ''
                }`}
              >
                <Icon className="text-copper mb-5" />
                <h3 className="font-display text-ink text-lg leading-tight mb-2.5">
                  {service.title}
                </h3>
                <p className="text-slate text-[14px] leading-relaxed normal-case flex-1">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10.5px] font-semibold tracking-[0.04em] uppercase text-slate bg-ink-line/10 border border-ink-line/20 px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
