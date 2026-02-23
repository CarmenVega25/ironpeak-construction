const stats = [
  { num: "400+", label: "Projects Completed" },
  { num: "10+", label: "Years in Business" },
  { num: "98%", label: "On-Time Delivery Rate" },
  { num: "5", label: "Bay Area Cities Served" },
];

export default function Stats() {
  return (
    <section className="py-20 bg-red overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20">
          {stats.map((s) => (
            <div
              key={s.label}
              className="px-8 py-10 text-center fade-up border-b lg:border-b-0 border-white/20 last:border-b-0"
            >
              <div className="font-display text-[3.5rem] text-white leading-none">{s.num}</div>
              <div className="text-[0.72rem] font-medium tracking-[0.14em] uppercase text-white/65 mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}