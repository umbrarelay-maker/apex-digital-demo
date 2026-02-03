const services = [
  {
    icon: "🔍",
    title: "SEO & Content",
    desc: "Rank higher, get found. We craft data-backed SEO strategies and compelling content that drives organic traffic and builds authority.",
    features: ["Technical SEO Audits", "Content Strategy", "Link Building", "Local SEO"],
  },
  {
    icon: "🎯",
    title: "PPC & Paid Media",
    desc: "Maximum ROI on every dollar spent. Our PPC campaigns are precision-targeted to convert clicks into customers.",
    features: ["Google Ads", "Meta Ads", "Retargeting", "A/B Testing"],
  },
  {
    icon: "💻",
    title: "Web Design & Dev",
    desc: "Beautiful, blazing-fast websites that convert visitors into leads. Built with the latest tech for peak performance.",
    features: ["Custom Design", "Next.js / React", "E-commerce", "CMS Integration"],
  },
  {
    icon: "📱",
    title: "Social Media",
    desc: "Build engaged communities and turn followers into fans. Strategic content that amplifies your brand voice.",
    features: ["Strategy & Planning", "Content Creation", "Community Mgmt", "Analytics"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl md:text-5xl font-bold text-dark mt-3 mb-4">Services That Drive Growth</h2>
          <p className="text-gray text-lg max-w-2xl mx-auto">End-to-end digital marketing solutions tailored to your business goals.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="group bg-gray-light hover:bg-dark rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold text-dark group-hover:text-white mb-3 transition-colors">{s.title}</h3>
              <p className="text-gray group-hover:text-gray-300 mb-5 text-sm leading-relaxed transition-colors">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="text-sm text-gray group-hover:text-gray-400 flex items-center gap-2 transition-colors">
                    <span className="text-primary text-xs">●</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
