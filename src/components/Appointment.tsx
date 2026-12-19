import { useState, type FormEvent } from 'react';
import { CalendarCheck, Check, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Reveal } from './Reveal';

const services = [
  'Hair Styling',
  'Facials & Skin',
  'Nail Care',
  'Makeup',
  'Spa & Massage',
  'Bridal Package',
];

export function Appointment() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="appointment" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-blush/70 shadow-card lg:grid lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between bg-gradient-to-b from-dusty/30 to-blush p-8 sm:p-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-rosegold">
                  Visit us
                </p>
                <h2 className="mt-4 font-display text-3xl font-medium text-plum sm:text-4xl">
                  Book your visit
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-plum-soft">
                  Use the form to start your booking — or simply drop by. We
                  will confirm your appointment time personally.
                </p>
              </div>

              <ul className="mt-10 space-y-5 text-sm text-plum">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rosegold" />
                  <span>123 Placeholder Avenue, Suite 4, Your City</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rosegold" />
                  <span>+1 (000) 000-0000</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-rosegold" />
                  <span>hello@elora.example</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rosegold" />
                  <span>
                    Tue – Sat, 9:00 – 19:00
                    <br />
                    <span className="text-plum-soft">Closed Sunday & Monday</span>
                  </span>
                </li>
              </ul>

              <p className="mt-10 text-xs text-plum-soft/80">
                Placeholder contact details — update with your salon’s
                information.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={120}>
            <div className="p-8 sm:p-10">
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-glass">
                    <Check className="h-8 w-8 text-rosegold" strokeWidth={2} />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-plum">
                    Thank you
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-plum-soft">
                    Your request has been noted. We will reach out shortly to
                    confirm your appointment time.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-full border border-plum/20 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-plum transition-colors hover:border-rosegold hover:text-rosegold"
                  >
                    Book another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-plum-soft">
                        Name
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        className="mt-2 w-full rounded-xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-plum placeholder-plum-soft/50 outline-none transition-all duration-300 focus:border-dusty focus:shadow-glass"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-plum-soft">
                        Phone
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="Your phone number"
                        className="mt-2 w-full rounded-xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-plum placeholder-plum-soft/50 outline-none transition-all duration-300 focus:border-dusty focus:shadow-glass"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-plum-soft">
                        Service
                      </span>
                      <select
                        required
                        defaultValue=""
                        className="mt-2 w-full appearance-none rounded-xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-plum outline-none transition-all duration-300 focus:border-dusty focus:shadow-glass"
                      >
                        <option value="" disabled>
                          Choose a service
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-plum-soft">
                        Preferred date
                      </span>
                      <input
                        type="date"
                        required
                        className="mt-2 w-full rounded-xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-plum outline-none transition-all duration-300 focus:border-dusty focus:shadow-glass"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-plum-soft">
                      Notes (optional)
                    </span>
                    <textarea
                      rows={4}
                      placeholder="Anything we should know?"
                      className="mt-2 w-full resize-none rounded-xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-plum placeholder-plum-soft/50 outline-none transition-all duration-300 focus:border-dusty focus:shadow-glass"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] text-pearl shadow-glass transition-all duration-300 hover:bg-rosegold hover:shadow-card-hover sm:w-auto"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Request appointment
                  </button>
                  <p className="text-xs leading-relaxed text-plum-soft/80">
                    This is a placeholder form — requests are not yet sent
                    anywhere and will be connected to real booking later.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
