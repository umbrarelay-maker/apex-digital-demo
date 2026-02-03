const testimonials = [
  { name: "Sarah Chen", role: "CEO, TechFlow", text: "Apex Digital transformed our online presence. Organic traffic up 340% in 6 months — and our cost per lead dropped by half.", avatar: "SC" },
  { name: "Marcus Rivera", role: "Founder, GreenLeaf Co", text: "Their PPC team is next-level. We went from burning budget to a 5.2x ROAS within the first quarter. Absolute game-changers.", avatar: "MR" },
  { name: "Emily Watson", role: "CMO, UrbanEdge", text: "The website they built us isn't just beautiful — it converts. 68% increase in qualified leads since launch.", avatar: "EW" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-gray-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-bold text-dark mt-3 mb-4">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-accent">★</span>
                ))}
              </div>
              <p className="text-dark/80 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-dark text-sm">{t.name}</div>
                  <div className="text-gray text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
