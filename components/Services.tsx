"use client";

import { useState } from "react";

const services = [
  {
    number: "01",
    title: "Residential Construction",
    description:
      "From custom homes to full-scale residential builds, we deliver quality craftsmanship on time and on budget. Every project is managed with precision from permit to final walkthrough.",
    features: ["Custom Home Builds", "New Construction", "Multi-Unit Residential", "Foundation & Framing"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Home Remodeling & Renovation",
    description:
      "Transform your existing space with a renovation that adds real value. We handle kitchen remodels, bathroom upgrades, additions, and whole home transformations with minimal disruption.",
    features: ["Kitchen & Bath Remodels", "Room Additions", "Interior Renovations", "ADU Construction"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Commercial Build-Outs",
    description:
      "We build functional, code-compliant commercial spaces for small businesses across the Bay Area. Whether it's retail, office, or light industrial, we bring your vision to life on schedule.",
    features: ["Office Fit-Outs", "Retail Spaces", "Restaurant Build-Outs", "Warehouse Improvements"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Design-Build Services",
    description:
      "One team. One contract. Zero confusion. Our design-build approach streamlines the entire process from architectural concept through construction. Saving you time, money, and headaches.",
    features: ["Architectural Planning", "3D Visualization", "Permitting Support", "Turnkey Delivery"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Structural & Concrete Work",
    description:
      "Solid foundations. Reinforced structures. Our structural and concrete team handles everything from slabs and retaining walls to seismic retrofitting. Built to California code and built to last.",
    features: ["Foundation Pours", "Retaining Walls", "Seismic Retrofitting", "Flatwork & Slabs"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Project Management & Consulting",
    description:
      "Already have a contractor but need oversight? We step in as your owner's rep by managing timelines, budgets, and subcontractors so your project stays on track from day one.",
    features: ["Budget Management", "Subcontractor Oversight", "Schedule Control", "Owner's Representation"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const active = (i: number) => activeIndex === i;

  return (
    <section id="services" className="bg-light py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-red font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-4">
              <span className="block w-6 h-px bg-red" />
              What We Build
            </span>
            <h2 className="font-display text-5xl md:text-7xl text-black uppercase leading-none">
              Our <span className="text-red">Services</span>
            </h2>
          </div>
          <p className="font-sans text-charcoal text-base max-w-md leading-relaxed">
            From foundation to finish, IronPeak delivers full-service construction across the Bay Area.
            Every project is backed by a dedicated team, clear timelines, and a commitment to quality.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-300">
          {services.map((service, i) => (
            <div
              key={i}
              style={{ backgroundColor: active(i) ? "#0D0D0D" : "#ffffff" }}
              className="relative p-8 cursor-pointer transition-colors duration-300"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Top row: icon + number */}
              <div className="flex items-start justify-between mb-6">
                <div
                  style={{
                    backgroundColor: active(i) ? "#D0201A" : "#F2F1EF",
                    color: active(i) ? "#ffffff" : "#2E2E2E",
                  }}
                  className="p-3 rounded transition-colors duration-300"
                >
                  {service.icon}
                </div>
                <span
                  style={{ color: active(i) ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)" }}
                  className="font-display text-6xl leading-none select-none transition-colors duration-300"
                >
                  {service.number}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{ color: active(i) ? "#ffffff" : "#0D0D0D" }}
                className="font-display text-2xl uppercase leading-tight mb-3 transition-colors duration-300"
              >
                {service.title}
              </h3>

              {/* Description — charcoal on white, light gray on black */}
              <p
                style={{ color: active(i) ? "#D1D5DB" : "#2E2E2E" }}
                className="font-sans text-sm leading-relaxed mb-6 transition-colors duration-300"
              >
                {service.description}
              </p>

              {/* Feature list */}
              <ul className="space-y-2 mb-8">
                {service.features.map((feat, j) => (
                  <li
                    key={j}
                    style={{ color: active(i) ? "#E5E7EB" : "#1A1A1A" }}
                    className="flex items-center gap-2 font-sans text-sm font-medium transition-colors duration-300"
                  >
                    <span
                      style={{ backgroundColor: active(i) ? "#D0201A" : "#2E2E2E" }}
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-300"
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* Divider + CTA */}
              <div
                style={{ borderColor: active(i) ? "rgba(255,255,255,0.1)" : "#E5E7EB" }}
                className="border-t pt-6 transition-colors duration-300"
              >
                <a
                  href="#contact"
                  style={{ color: active(i) ? "#D0201A" : "#0D0D0D" }}
                  className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-widest uppercase transition-colors duration-300"
                >
                  Get a Quote
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-black mt-px p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-sans text-gray-400 text-sm mb-1">Ready to start your project?</p>
            <p className="font-display text-white text-2xl md:text-3xl uppercase">
              Let&apos;s talk about what you need to build.
            </p>
          </div>
          <a
            href="tel:4085550198"
            className="flex-shrink-0 inline-flex items-center gap-3 bg-red hover:bg-red-dark text-white font-sans font-semibold text-sm px-8 py-4 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            (408) 555-0198
          </a>
        </div>

      </div>
    </section>
  );
}