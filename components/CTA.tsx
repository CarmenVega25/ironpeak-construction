import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
          alt="Construction project"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/90" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center gap-12 fade-up">
          <div>
            <div className="inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/80 mb-5">
              <span className="block w-7 h-[2px] bg-white/30" />
              Get Started
            </div>
            <h2
              className="font-display text-white tracking-[0.02em]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: 1 }}
            >
              Ready to <span className="text-red">Build</span>
              <br />Something Great?
            </h2>
            <p className="text-[0.95rem] font-light text-white/85 mt-4 max-w-[480px]">
              Tell us about your project. We'll get back to you within one business
              day with a straight answer and a clear path forward.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a href="tel:4085550198" className="btn-primary whitespace-nowrap">
              Call (408) 555-0198 <ArrowRight size={14} />
            </a>
            <a href="mailto:info@ironpeakgroup.com" className="btn-outline-white whitespace-nowrap justify-center">
              Email Us <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}