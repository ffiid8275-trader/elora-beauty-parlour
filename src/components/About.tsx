import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] shadow-glass-lg">
              <img
                src="https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Stylist caring for a client's hair in a bright salon"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="glass absolute -bottom-6 -right-3 rounded-2xl px-6 py-5 sm:-right-6">
              <p className="font-display text-3xl font-semibold text-plum">You first</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-rosegold">
                Always unhurried
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-rosegold">
              About ÉLORA
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-plum sm:text-5xl">
              A quiet moment,
              <br />
              just for you
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 leading-relaxed text-plum-soft">
              ÉLORA is a boutique beauty parlour built around one simple idea:
              your appointment should feel like a pause. Light-filled spaces,
              gentle music and a team that listens before it lifts a brush.
            </p>
            <p className="mt-4 leading-relaxed text-plum-soft">
              Every treatment begins with a short consultation, so we can tailor
              products and techniques to you — whether you have twenty minutes
              or a whole afternoon.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 space-y-4">
              {[
                'Personal consultation before every treatment',
                'Gentle, quality products for skin and hair',
                'Calm, light-filled studio spaces',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rosegold" />
                  <span className="text-plum">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={300}>
            <a
              href="#appointment"
              className="mt-10 inline-flex items-center rounded-full border border-plum/20 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-plum transition-all duration-300 hover:border-rosegold hover:text-rosegold"
            >
              Meet us in person
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
