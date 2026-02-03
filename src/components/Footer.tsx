export default function Footer() {
  return (
    <footer className="border-t border-border-light py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#" className="text-sm font-semibold tracking-tight text-primary">
          apex<span className="text-text-tertiary">.</span>digital
        </a>
        <div className="flex gap-8">
          {["Services", "Work", "Testimonials", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs text-text-tertiary hover:text-primary link-underline transition-colors duration-300">
              {item}
            </a>
          ))}
        </div>
        <p className="text-xs text-text-tertiary">© 2026</p>
      </div>
    </footer>
  );
}
