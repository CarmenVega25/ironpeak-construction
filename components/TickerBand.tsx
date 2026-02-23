const items = [
  "Residential Construction",
  "Commercial Build-Outs",
  "Home Remodeling",
  "Design-Build Services",
  "Structural & Concrete",
  "Project Management",
  "Bay Area General Contractor",
  "Licensed & Insured",
];

export default function TickerBand() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-black py-5 overflow-hidden">
      <div className="flex gap-12 whitespace-nowrap ticker-animate">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/40 flex-shrink-0"
          >
            <span className="block w-[5px] h-[5px] bg-red rounded-full flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}