const LOCATIONS = [
  'GOLD CANYON, AZ',
  'GILBERTSVILLE, PA',
  'SAN MARCOS, TX',
  'FLAGSTAFF, AZ',
  'HAINES CITY, FL',
  'OCOEE, FL',
  'SAFFORD, AZ',
  'WINTER GARDEN, FL',
  'NORTH OLMSTED, OH',
  'GOODYEAR, AZ',
];

export default function LocationTicker() {
  const items = [...LOCATIONS, ...LOCATIONS];

  return (
    <div className="bg-copper-grad overflow-hidden py-2.5" aria-hidden="true">
      <div className="flex whitespace-nowrap marquee-track">
        {items.map((city, i) => (
          <span key={i} className="flex items-center text-[12px] font-bold tracking-[0.12em] text-ink/90 mx-4">
            {city}
            <span className="mx-4 text-ink/50">&bull;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
