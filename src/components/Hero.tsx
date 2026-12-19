import { ArrowRight, Star } from 'lucide-react';
import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-blush blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-1/2 h-80 w-80 rounded-full bg-dusty-light/50 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-5 pb-20 pt-32 sm:px-6 md:flex-row md:gap-10 md:pt-40 lg:gap-16 lg:pb-28">
        <div className="w-full md:w-1/2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-dusty/40 bg-white/60 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.25em] text-rosegold backdrop-blur">
              <Star className="h-3 w-3 fill-rosegold text-rosegold" />
              Beauty & Wellness Studio
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.1] text-plum sm:text-6xl lg:text-7xl">
              Where beauty
              <br />
              meets <em className="text-rosegold">serenity</em>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-plum-soft sm:text-lg">
              ÉLORA is your place to unwind and glow. From effortless styling to
              skin and nail care, our team helps you feel beautifully yourself.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                className="group inline-flex items-center gap-2 rounded-full bg-plum px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-pearl shadow-glass transition-all duration-300 hover:bg-rosegold hover:shadow-card-hover"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center rounded-full border border-plum/20 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-plum transition-all duration-300 hover:border-rosegold hover:text-rosegold"
              >
                Our Services
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-12 flex items-center gap-6 text-sm text-plum-soft">
              <div>
                <p className="font-display text-2xl font-semibold text-plum">6+</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em]">Services</p>
              </div>
              <div className="h-10 w-px bg-dusty/40" />
              <div>
                <p className="font-display text-2xl font-semibold text-plum">Expert</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em]">Stylists</p>
              </div>
              <div className="h-10 w-px bg-dusty/40" />
              <div>
                <p className="font-display text-2xl font-semibold text-plum">Calm</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em]">Studio</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="w-full md:w-1/2" delay={150}>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-glass-lg">
              <img
                src="https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Bright and elegant beauty salon interior with round mirrors"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="eager"
              />
            </div>
            <div className="glass absolute -bottom-6 left-4 animate-float rounded-2xl px-5 py-4 sm:left-8">
              <p className="font-display text-lg font-semibold text-plum">Glow ritual</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-rosegold">
                Facials · Hair · Nails
              </p>
            </div>
            <div className="glass absolute -top-5 right-4 hidden animate-float-slow rounded-2xl px-5 py-4 sm:block">
              <p className="font-display text-lg font-semibold text-plum">Relax & renew</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-rosegold">
                Your moment
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
