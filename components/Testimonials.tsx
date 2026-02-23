const reviews = [
  {
    initials: "MR",
    text: "IronPeak was the most organized construction company I've worked with. They gave us a timeline on day one, stuck to it, and the quality was exceptional. Our home renovation came out better than we imagined.",
    name: "Marcus & Rachel T.",
    role: "Homeowners — Palo Alto, CA",
  },
  {
    initials: "DL",
    text: "As a real estate investor, I've used a lot of contractors across the Bay Area. IronPeak is at another level. They flagged potential issues before they became problems, and their project management saved us significant money.",
    name: "David L.",
    role: "Real Estate Investor — San Jose, CA",
  },
  {
    initials: "SK",
    text: "We hired IronPeak to build out our new office space in Santa Clara. They hit every deadline, communicated proactively, and left the site spotless. Our team walked in on opening day to a perfect space.",
    name: "Sarah K.",
    role: "Business Owner — Santa Clara, CA",
  },
];

function Stars() {
  return (
    <div className="flex gap-1 mb-5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-[14px] h-[14px] fill-[#F4B942]" viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-light">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 fade-up">
          <div className="inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-red mb-4">
            <span className="block w-7 h-[2px] bg-red" />
            Client Reviews
            <span className="block w-7 h-[2px] bg-red" />
          </div>
          <h2
            className="font-display tracking-[0.02em]"
            style={{ fontSize: "clamp(2.4rem, 4vw, 3.4rem)", lineHeight: 1 }}
          >
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white p-10 fade-up">
              <Stars />
              <p className="font-serif italic text-[1rem] leading-[1.75] text-dark mb-7">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-charcoal flex items-center justify-center font-display text-[1rem] text-white flex-shrink-0">
                  {r.initials}
                </div>
                <div>
                  <div className="text-[0.85rem] font-semibold">{r.name}</div>
                  <div className="text-[0.75rem] text-mid mt-[2px]">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}