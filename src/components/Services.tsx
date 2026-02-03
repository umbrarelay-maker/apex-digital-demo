const services = [
  {
    number: "01",
    title: "Search & SEO",
    desc: "Technical audits, content strategy, and link building that drives organic growth. Average 340% traffic increase in 6 months.",
  },
  {
    number: "02",
    title: "Paid Media",
    desc: "Precision-targeted campaigns across Google and Meta. We optimize every dollar for maximum return on ad spend.",
  },
  {
    number: "03",
    title: "Web Design",
    desc: "Beautiful, fast websites built with modern tech. Designed to convert visitors into customers — not just look pretty.",
  },
  {
    number: "04",
    title: "Social & Content",
    desc: "Strategic content that builds communities and amplifies your brand voice across every platform that matters.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 md:py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-20">
          <p className="text-text-tertiary text-sm tracking-widest uppercase mb-4">Services</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-primary tracking-tight">
            Four disciplines,
            <br />
            one clear strategy.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
          {services.map((s) => (
            <div key={s.number} className="bg-white p-10 md:p-12 group hover:bg-surface transition-colors duration-500">
              <span className="text-xs text-text-tertiary font-mono tracking-wider">{s.number}</span>
              <h3 className="text-xl font-semibold text-primary mt-3 mb-4 flex items-center gap-3">
                {s.title}
                <span className="inline-block w-0 group-hover:w-6 h-px bg-accent transition-all duration-500" />
              </h3>
              <p className="text-text-secondary text-[0.95rem] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
