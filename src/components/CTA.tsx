export default function CTA() {
  return (
    <section id="contact" className="py-32 md:py-40 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-text-tertiary text-sm tracking-widest uppercase mb-4">Get started</p>
        <h2 className="text-3xl md:text-5xl font-semibold text-primary tracking-tight mb-6">
          Let&apos;s build something
          <br />
          <span className="text-text-tertiary">worth talking about.</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed mb-12 max-w-lg mx-auto">
          Book a free 30-minute strategy call. We&apos;ll audit your digital presence and map out where the real opportunities are.
        </p>
        <a
          href="mailto:hello@apexdigital.com"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-black/10 group"
        >
          Start a conversation
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  );
}
