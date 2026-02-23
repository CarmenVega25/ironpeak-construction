import Image from "next/image";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=80",
    cat: "Residential Construction",
    name: "Willow Glen Custom Home",
    loc: "San Jose, CA — 3,400 sq ft",
  },
  {
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80",
    cat: "Home Remodeling",
    name: "Modern Kitchen Renovation",
    loc: "Palo Alto, CA",
  },
  {
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80",
    cat: "Commercial Build-Out",
    name: "Tech Office Interior",
    loc: "Santa Clara, CA — 8,000 sq ft",
  },
  {
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700&q=80",
    cat: "ADU Addition",
    name: "Backyard ADU Build",
    loc: "Sunnyvale, CA — 650 sq ft",
  },
  {
    img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=700&q=80",
    cat: "Structural & Concrete",
    name: "Retaining Wall System",
    loc: "Fremont, CA",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="flex justify-between items-end mb-12 gap-6 flex-wrap fade-up">
          <div>
            <span className="section-tag">Our Work</span>
            <h2
              className="font-display tracking-[0.02em] mt-3"
              style={{ fontSize: "clamp(2.4rem, 4vw, 3.4rem)", lineHeight: 1 }}
            >
              Recent Projects
            </h2>
          </div>
          <a href="#contact" className="btn-outline-dark">
            View All Work <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] grid-rows-[280px_280px] gap-4">
          {projects.map((p, i) => (
            <div
              key={p.name}
              className={`group relative overflow-hidden cursor-pointer fade-up ${
                i === 0 ? "row-span-2" : ""
              }`}
            >
              <Image
                src={p.img}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent flex flex-col justify-end p-6">
                <span className="text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-red mb-1">
                  {p.cat}
                </span>
                <div className="font-display text-[1.25rem] text-white tracking-[0.04em]">
                  {p.name}
                </div>
                <div className="text-[0.75rem] text-white/50 mt-1">{p.loc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}