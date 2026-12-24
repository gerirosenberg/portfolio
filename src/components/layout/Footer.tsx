import { navLinks } from "../../data/navLinks";

export default function Footer() {
  const footerLinks = navLinks.filter((link) => link.footer);
  return (
    <div className="bg-bark pt-2 pb-4 md:pb-8">
      <div className="mx-5 mt-5 flex items-center justify-between gap-4 text-paper font-mono text-sm md:mx-16 md:mt-8 md:flex-wrap md:text-[15px]">
        <div className="text-left">
          Offline in 2026: 100-mile ultramarathon finisher, Arizona Trail
          thru-hiker
        </div>
        <nav aria-label="Main nav" className="hidden gap-5 md:flex">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
