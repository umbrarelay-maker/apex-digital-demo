export default function Footer() {
  return (
    <footer className="bg-dark-light border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-2xl font-bold">
            <span className="text-primary">Apex</span>
            <span className="text-white">Digital</span>
          </div>
          <div className="flex gap-6">
            {["Services", "Results", "Testimonials", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                {item}
              </a>
            ))}
          </div>
          <p className="text-gray-500 text-sm">© 2026 Apex Digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
