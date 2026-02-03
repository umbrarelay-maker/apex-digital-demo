const testimonials = [
  {
    text: "Apex Digital transformed our online presence. Organic traffic up 340% in six months — and our cost per lead dropped by half.",
    name: "Sarah Chen",
    role: "CEO, TechFlow",
  },
  {
    text: "Their PPC team is extraordinary. We went from burning budget to a 5.2× ROAS within the first quarter.",
    name: "Marcus Rivera",
    role: "Founder, GreenLeaf",
  },
  {
    text: "The website they built us isn't just beautiful — it converts. 68% increase in qualified leads since launch.",
    name: "Emily Watson",
    role: "CMO, UrbanEdge",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 md:py-40 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-20">
          <p className="text-text-tertiary text-sm tracking-widest uppercase mb-4">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-primary tracking-tight">
            Trusted by teams
            <br />
            that demand results.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="hover-lift bg-white rounded-2xl p-8 md:p-10 border border-border-light">
              <p className="text-text-secondary leading-relaxed mb-8">&ldquo;{t.text}&rdquo;</p>
              <div>
                <div className="text-sm font-medium text-primary">{t.name}</div>
                <div className="text-xs text-text-tertiary mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
