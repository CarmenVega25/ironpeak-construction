import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Logo = () => (
  <Link href="/" className="flex items-center gap-3">
    <div
      className="w-[46px] h-[46px] bg-red flex items-center justify-center flex-shrink-0"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)" }}
    >
      <span className="font-display text-[1.4rem] text-white">IP</span>
    </div>
    <div>
      <strong className="block font-display text-[1.1rem] tracking-[0.06em] text-white">
        IronPeak
      </strong>
      <small className="text-[0.62rem] font-medium tracking-[0.12em] uppercase text-white/35">
        Construction Group
      </small>
    </div>
  </Link>
);

export default function Footer() {
  return (
    <footer className="bg-dark">
      <div className="max-w-[1200px] mx-auto px-6 pt-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 pb-16 border-b border-white/[0.08]">

          <div>
            <Logo />
            <p className="text-[0.85rem] font-light leading-[1.75] text-white/45 mt-5 mb-7">
              Full-service residential and commercial construction across the Bay
              Area. Dependable timelines, clear communication, and solid workmanship
              since 2014.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-[38px] h-[38px] border border-white/12 flex items-center justify-center transition-all hover:bg-red hover:border-red">
                <svg className="w-[14px] h-[14px] text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-[38px] h-[38px] border border-white/12 flex items-center justify-center transition-all hover:bg-red hover:border-red">
                <svg className="w-[14px] h-[14px] text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-[38px] h-[38px] border border-white/12 flex items-center justify-center transition-all hover:bg-red hover:border-red">
                <svg className="w-[14px] h-[14px] text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-[0.6rem]">
              {["About Us", "Services", "Our Process", "Projects", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/\s+/g, "")}`} className="text-[0.85rem] font-light text-white/45 hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-[0.6rem]">
              {[
                "Residential Construction",
                "Home Remodeling",
                "Commercial Build-Outs",
                "Design-Build",
                "Structural & Concrete",
                "Project Management",
              ].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-[0.85rem] font-light text-white/45 hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white mb-6">
              Contact Us
            </h4>
            <div className="flex flex-col gap-4">
              {[
                { icon: <Phone size={15} />, text: "(408) 555-0198" },
                { icon: <Mail size={15} />, text: "info@ironpeakgroup.com" },
                { icon: <MapPin size={15} />, text: "San Jose, California\nServing the Bay Area" },
                { icon: <Clock size={15} />, text: "Mon–Fri: 7am – 6pm\nSat: 8am – 3pm" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <span className="text-red flex-shrink-0 mt-[2px]">{icon}</span>
                  <span className="text-[0.85rem] font-light text-white/50 leading-[1.5] whitespace-pre-line">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[0.78rem] text-white/25">
            © 2025 IronPeak Construction Group. All Rights Reserved. CA License #XXXXXXX
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
              <a key={l} href="#" className="text-[0.78rem] text-white/25 hover:text-white/60 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}