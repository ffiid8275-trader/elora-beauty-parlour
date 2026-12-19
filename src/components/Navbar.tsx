import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 sm:px-7 ${
          scrolled ? 'bg-white/75 shadow-glass-lg' : 'bg-white/45 shadow-glass'
        } border border-white/60 backdrop-blur-xl`}
      >
        <a href="#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Sparkles className="h-5 w-5 text-rosegold" strokeWidth={1.5} />
          <span className="font-display text-2xl font-semibold tracking-[0.18em] text-plum">
            ÉLORA
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-[0.8rem] font-medium uppercase tracking-[0.18em] text-plum-soft transition-colors duration-300 hover:text-plum"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-rosegold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#appointment"
            className="hidden rounded-full bg-plum px-6 py-2.5 text-[0.8rem] font-medium uppercase tracking-[0.15em] text-pearl shadow-glass transition-all duration-300 hover:bg-rosegold hover:shadow-card-hover md:inline-block"
          >
            Book Now
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 text-plum transition-colors hover:bg-blush md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl md:hidden">
          <div className="glass rounded-2xl p-5">
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.15em] text-plum-soft transition-colors hover:bg-blush hover:text-plum"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#appointment"
              onClick={() => setOpen(false)}
              className="mt-3 block rounded-full bg-plum px-6 py-3 text-center text-sm font-medium uppercase tracking-[0.15em] text-pearl transition-colors hover:bg-rosegold"
            >
              Book an Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
