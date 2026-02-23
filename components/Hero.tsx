import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] flex items-end pb-24 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1800&q=80"
          alt="Construction site"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0D0D0D] to-transparent" />
      </div>

      <div className="container relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="max-w-[700px]">
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-10 h-[1px] bg-red flex-shrink-0" />
            <span className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-white/80">
              San Jose, California — Est. 2014
            </span>
          </div>

          <h1
            className="font-display leading-[0.92] tracking-[0.02em] text-white mb-7"
            style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
          >
            Built<br />to Last.<br />
            <span className="text-red">Built Right.</span>
          </h1>

          <p className="text-[1.05rem] font-light leading-[1.7] text-white/90 max-w-[480px] mb-10">
            IronPeak Construction Group delivers dependable residential and commercial
            construction across the Bay Area. Solid workmanship,
            clear timelines, and results you can stand behind.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a href="#contact" className="btn-primary">
              Get a Free Quote <ArrowRight size={14} />
            </a>
            <a href="#services" className="btn-outline-white">
              Our Services <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-24 z-10 hidden lg:flex flex-col">
        {[
          { num: "10+", label: "Years in Business" },
          { num: "400+", label: "Projects Completed" },
          { num: "5★", label: "Client Satisfaction" },
        ].map((s) => (
          <div
            key={s.label}
            className="px-8 py-6 border-l-[3px] border-red bg-black/85 backdrop-blur-sm min-w-[180px] border-t border-t-white/[0.08] first:border-t-0"
          >
            <div className="font-display text-[2.4rem] text-white leading-none">{s.num}</div>
            <div className="text-[0.68rem] font-medium tracking-[0.12em] uppercase text-white/75 mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}