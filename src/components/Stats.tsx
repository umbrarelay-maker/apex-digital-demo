const stats = [
  { value: "500+", label: "Clients" },
  { value: "3.2×", label: "Avg. ROI" },
  { value: "98%", label: "Retention" },
  { value: "12", label: "Years" },
];

export default function Stats() {
  return (
    <section id="work" className="py-20 px-6 border-y border-border-light">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="text-3xl md:text-4xl font-semibold text-primary tracking-tight group-hover:text-accent transition-colors duration-500">
                {s.value}
              </div>
              <div className="text-text-tertiary text-sm mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
