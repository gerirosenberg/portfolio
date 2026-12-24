import { navLinks } from "../../data/navLinks";
export default function Header() {
  const headerLinks = navLinks.filter((link) => link.header !== false);
  return (
    <div className="mx-5 mt-5 flex items-center justify-between gap-4 border-b-2 border-ink pb-2.5 font-mono text-sm md:mx-16 md:mt-8 md:flex-wrap md:pb-3 md:text-[15px]">
      <div className="font-semibold text-left">
        Geri Rosenberg
        <span className="hidden md:inline">
          {" "}
          / frontend geospatial engineer
        </span>
      </div>
      <nav aria-label="Main nav" className="hidden gap-5 md:flex">
        {headerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="underline hover:text-moss"
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
