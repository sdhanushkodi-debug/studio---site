import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/theera_photography",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 fill-current"
      >
        <path d="M12 7a5 5 0 105 5 5 5 0 00-5-5m0 8a3 3 0 113-3 3 3 0 01-3 3m5.5-8.8a1.2 1.2 0 111.2-1.2 1.2 1.2 0 01-1.2 1.2M12 2.2c3.2 0 3.6 0 4.9.07a6 6 0 014.2 1.63 6 6 0 011.63 4.21C22.9 9.34 22.9 9.78 22.9 13s0 3.6-.07 4.89a6 6 0 01-1.63 4.21 6 6 0 01-4.21 1.63c-1.3.09-1.7.09-4.9.09s-3.6 0-4.89-.07a6 6 0 01-4.21-1.63 6 6 0 01-1.63-4.21C2.1 16.6 2.1 16.2 2.1 13s0-3.6.07-4.89a6 6 0 011.63-4.21A6 6 0 018.01 2.27C9.3 2.19 9.7 2.2 12 2.2m0-2.2C8.74 0 8.33 0 7 .07A8 8 0 00.07 7C0 8.33 0 8.74 0 12s0 3.67.07 5A8 8 0 007 23.93c1.33.07 1.74.07 5 .07s3.67 0 5-.07A8 8 0 0023.93 17c.07-1.33.07-1.74.07-5s0-3.67-.07-5A8 8 0 0017 0.07C15.67 0 15.26 0 12 0z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/manojkaleesh",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 fill-current"
      >
        <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.3V12h2.3V9.7c0-2.3 1.4-3.6 3.5-3.6a14.1 14.1 0 012 .18v2.2H14c-1.1 0-1.4.7-1.4 1.4V12h2.5l-.4 2.9h-2.1v7A10 10 0 0022 12z" />
      </svg>
    ),
  },
];

const navLinkClass =
  "text-sm font-medium uppercase tracking-[0.08em] text-neutral-300 hover:text-white transition-colors";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-neutral-800 bg-black/95 backdrop-blur">
      {/* Mobile-first layout */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-full border-2 border-brandGold overflow-hidden shadow-gold flex-shrink-0">
            <img
              src="/logo.jpg"
              alt="Theera Photography Logo"
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>

          <div className="text-center sm:text-left">
            <p className="font-theera font-bold text-xl tracking-tight text-white">
              Theera Photography
            </p>
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              Manoj Kaleesh
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Primary"
          className="mt-2 flex w-full justify-center gap-4 sm:mt-0 sm:w-auto sm:justify-start"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${navLinkClass} ${isActive ? "text-white" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Social Links */}
        <div className="mt-2 flex w-full justify-center gap-4 sm:mt-0 sm:w-auto sm:justify-end">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-brandGold"
            >
              <span className="text-neutral-400" aria-hidden>
                {link.icon}
              </span>
              <span className="sr-only sm:not-sr-only">{link.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Booking Bar — Short on mobile, full on desktop */}
      <div className="border-t border-neutral-800 bg-black px-4 py-2 text-center text-xs uppercase tracking-[0.2em] text-neutral-400">
        
        {/* Mobile Short Message */}
        <span className="block sm:hidden">
          Bookings: DM @theera_photography
        </span>

        {/* Desktop Full Message */}
        <span className="hidden sm:inline">
          For bookings & enquiries, DM @theera_photography / manoj kaleesh or call{" "}
          <a
            href="https://wa.me/919842840676"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-500 underline"
          >
            +91 98428 40676
          </a>
        </span>

      </div>
    </header>
  );
}
