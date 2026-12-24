export type NavLink = {
  label: string;
  href: string;
  header?: boolean; // default true unless stated otherwise
  footer?: boolean;
};

export const navLinks: NavLink[] = [
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "resume", href: "#resume" },
  {
    label: "email",
    href: "mailto:geri.rosenberg@gmail.com",
    header: false,
    footer: true,
  },
  { label: "github", href: "https://github.com/gerirosenberg", footer: true },
  {
    label: "linkedin",
    href: "https://linkedin.com/in/gerirosenberg",
    footer: true,
  },
];
