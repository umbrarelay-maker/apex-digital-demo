const stats = [
  { value: "500+", label: "Clients Served" },
  { value: "3.2x", label: "Avg. ROI Increase" },
  { value: "98%", label: "Client Retention" },
  { value: "#1", label: "Rated Agency in TX" },
];

export default function Stats() {
  return (
    <section id="results" className="py-16 bg-gradient-to-r from-primary to-primary-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-white mb-2">{s.value}</div>
              <div className="text-primary-light text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
