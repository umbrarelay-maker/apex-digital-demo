export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-60" />
      
      {/* Single soft accent glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/[0.03] rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="animate-fade-up">
          <p className="text-text-tertiary text-sm tracking-widest uppercase mb-8">Digital Marketing Agency</p>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-semibold text-primary leading-[1.1] tracking-tight mb-8 animate-fade-up animate-fade-up-delay-1">
          We help brands grow
          <br />
          <span className="text-text-tertiary">with clarity & purpose</span>
        </h1>
        <p className="text-text-secondary text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-12 animate-fade-up animate-fade-up-delay-2">
          Strategy-first digital marketing for companies that value simplicity, precision, and measurable results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animate-fade-up-delay-3">
          <a href="#contact" className="bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-black/10">
            Book a consultation
          </a>
          <a href="#services" className="text-text-secondary hover:text-primary px-8 py-3.5 rounded-full text-sm font-medium border border-border hover:border-text-tertiary transition-all duration-300">
            See our services ↓
          </a>
        </div>
      </div>
    </section>
  );
}
