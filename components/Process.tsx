const steps = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "We start with a no pressure conversation about your project goals, site conditions, and budget. You get a clear picture of what's possible before committing to anything.",
  },
  {
    num: "02",
    title: "Detailed Planning",
    desc: "Our team develops comprehensive plans, secures permits, finalizes material selections, and assembles a realistic project schedule with milestone checkpoints.",
  },
  {
    num: "03",
    title: "Skilled Execution",
    desc: "Our experienced crews get to work. Regular site updates keep you informed, and our project leads are reachable throughout the process.",
  },
  {
    num: "04",
    title: "Final Walkthrough",
    desc: "Before we hand over the keys, we conduct a thorough walkthrough with you. Every item is resolved to your satisfaction. That's the IronPeak standard.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-black relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-white/[0.02] pointer-events-none whitespace-nowrap select-none"
        style={{ fontSize: "20vw" }}
      >
        PROCESS
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative">
        <div className="text-center mb-20 fade-up">
          <div className="inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/50 mb-4">
            <span className="block w-7 h-[2px] bg-white/30" />
            How It Works
          </div>
          <h2
            className="font-display text-white tracking-[0.02em]"
            style={{ fontSize: "clamp(2.4rem, 4vw, 3.4rem)", lineHeight: 1 }}
          >
            From Vision to Completion
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 relative">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-[1px] bg-white/10" />
          {steps.map((step) => (
            <div key={step.num} className="group relative lg:pr-6 fade-up">
              <div className="w-16 h-16 bg-dark border-2 border-white/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-red group-hover:border-red relative z-10">
                <span className="font-display text-[1.2rem] text-white/30 transition-colors duration-300 group-hover:text-white">
                  {step.num}
                </span>
              </div>
              <h3 className="font-display text-[1.25rem] tracking-[0.04em] text-white mb-3">
                {step.title}
              </h3>
              <p className="text-[0.83rem] font-light leading-[1.75] text-white/45">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}