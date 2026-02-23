import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Users } from "lucide-react";

const pillars = [
  {
    icon: <CheckCircle2 size={16} className="text-red" />,
    title: "On-Time Delivery",
    desc: "We set realistic schedules and complete them.",
  },
  {
    icon: <Clock size={16} className="text-red" />,
    title: "Clear Communication",
    desc: "No surprises, you're always in the loop.",
  },
  {
    icon: <ShieldCheck size={16} className="text-red" />,
    title: "Licensed & Insured",
    desc: "Fully credentialed across California.",
  },
  {
    icon: <Users size={16} className="text-red" />,
    title: "Trusted Partners",
    desc: "Relationships built on repeat business.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-20 items-center">

          <div className="relative h-[480px] lg:h-[540px] fade-up">
            <div className="absolute top-0 left-0 overflow-hidden" style={{ width: "75%", height: "82%" }}>
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80"
                alt="IronPeak construction site"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div
              className="absolute bottom-0 right-0 border-[6px] border-white overflow-hidden"
              style={{ width: "55%", height: "50%" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&q=80"
                alt="Blueprint planning"
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
            <div className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 z-10 w-[110px] h-[110px] rounded-full bg-red flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(208,32,26,0.4)]">
              <span className="font-display text-[2.2rem] text-white leading-none">10+</span>
              <span className="text-[0.58rem] font-semibold tracking-[0.1em] uppercase text-white/80 text-center leading-[1.3] mt-1">
                Years of<br />Excellence
              </span>
            </div>
          </div>

          <div className="fade-up">
            <span className="section-tag">About IronPeak</span>
            <h2
              className="font-display tracking-[0.02em] mt-3 mb-6"
              style={{ fontSize: "clamp(2.4rem, 4vw, 3.4rem)", lineHeight: 1 }}
            >
              We Build With<br />Structure & Purpose
            </h2>
            <p className="text-[0.97rem] font-light leading-[1.8] text-mid mb-5">
              Founded in 2014, IronPeak Construction Group has been delivering
              high quality residential and commercial construction across the Bay Area.
              We built our reputation on one simple promise: no surprises.
            </p>
            <p className="text-[0.97rem] font-light leading-[1.8] text-mid mb-8">
              From homeowners undertaking their first renovation to real estate
              investors scaling a portfolio, our clients trust IronPeak because we
              combine sharp planning with hands-on execution and we communicate
              every step of the way.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {pillars.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-light flex items-center justify-center flex-shrink-0">
                    {p.icon}
                  </div>
                  <div>
                    <strong className="block text-[0.82rem] font-semibold mb-1">{p.title}</strong>
                    <span className="text-[0.78rem] text-mid leading-[1.5]">{p.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-outline-dark">
              Start Your Project <ArrowRight size={14} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}