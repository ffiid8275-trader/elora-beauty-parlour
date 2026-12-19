import { MapPin, Phone, Mail, Sparkles } from 'lucide-react';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Book an appointment', href: '#appointment' },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-dusty/20 bg-blush/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-rosegold" strokeWidth={1.5} />
              <span className="font-display text-2xl font-semibold tracking-[0.18em] text-plum">
                ÉLORA
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-plum-soft">
              A boutique beauty parlour where every appointment is a pause —
              gentle, unhurried and all about you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-rosegold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-plum-soft transition-colors hover:text-plum"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-rosegold">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-plum-soft">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rosegold" />
                <span>123 Placeholder Avenue, Suite 4, Your City</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-rosegold" />
                <span>+1 (000) 000-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-rosegold" />
                <span>hello@elora.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-dusty/25 pt-8 text-xs text-plum-soft/80 sm:flex-row">
          <p>© {new Date().getFullYear()} ÉLORA Beauty Parlour. All rights reserved.</p>
          <p>ÉLORA is temporary placeholder branding.</p>
        </div>
      </div>
    </footer>
  );
}
