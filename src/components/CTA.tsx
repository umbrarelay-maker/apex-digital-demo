export default function CTA() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-dark relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to 10x Your Growth?</h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Book a free 30-minute strategy call. We&apos;ll audit your current digital presence and show you exactly where the opportunities are.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:hello@apexdigital.com" className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-primary/25">
            Book Your Free Call
          </a>
          <a href="mailto:hello@apexdigital.com" className="border border-white/20 hover:border-white/40 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all">
            hello@apexdigital.com
          </a>
        </div>
      </div>
    </section>
  );
}
