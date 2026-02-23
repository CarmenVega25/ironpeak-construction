const areas = ["San Jose", "Santa Clara", "Sunnyvale", "Palo Alto", "Fremont", "Bay Area & Surrounding"];

export default function ServiceAreas() {
  return (
    <section className="py-[4.5rem] bg-black">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center gap-8 flex-wrap">
          <span className="text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-white/35 whitespace-nowrap">
            Service Areas
          </span>
          <div className="w-[1px] h-9 bg-white/10 hidden sm:block flex-shrink-0" />
          <ul className="flex gap-x-10 gap-y-3 flex-wrap">
            {areas.map((a) => (
              <li
                key={a}
                className="flex items-center gap-2 text-[0.82rem] text-white/60"
              >
                <span className="block w-[5px] h-[5px] rounded-full bg-red flex-shrink-0" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}