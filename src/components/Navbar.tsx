import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { business, whatsappLink } from "@/config/business";

const navItems = [
  { label: "Our shop", href: "#shop" },
  { label: "Services", href: "#services" },
  { label: "Pickup", href: "#pickup" },
  { label: "Find us", href: "#find-us" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="wrap nav__in" aria-label="Main">
        <a href="#top" className="brand">
          <img src="/media/logo-192.png" alt="" width={52} height={52} />
          <span className="brand__name">
            {business.shortName}
            <span className="brand__sub">Laundry & Dry Cleaning</span>
          </span>
        </a>

        <ul className="nav__links">
          {navItems.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>

        <a className="btn btn--navy nav__cta" href={whatsappLink("Hello, I'd like to book a pickup.")} target="_blank" rel="noopener noreferrer">
          Book a free pickup
        </a>

        <button
          className="nav__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <div id="nav-sheet" className={`nav__sheet ${open ? "is-open" : ""}`}>
        <ul>
          {navItems.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn--navy" href={whatsappLink("Hello, I'd like to book a pickup.")} target="_blank" rel="noopener noreferrer">
          Book a free pickup
        </a>
      </div>
    </header>
  );
};

export default Navbar;
