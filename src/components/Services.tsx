import { Sparkles, Heart, Flower2, Smile, Gem, Wand2, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

const services = [
  {
    icon: Sparkles,
    title: 'Hair Styling',
    description:
      'Cuts, blowouts and treatments tailored to your texture and lifestyle.',
  },
  {
    icon: Flower2,
    title: 'Facials & Skin',
    description: 'Deep-cleansing and hydrating facials for a rested, radiant glow.',
  },
  {
    icon: Gem,
    title: 'Nail Care',
    description: 'Manicures and pedicures with careful shaping and polished finishes.',
  },
  {
    icon: Wand2,
    title: 'Makeup',
    description: 'Soft daytime looks and refined evening makeup for every occasion.',
  },
  {
    icon: Heart,
    title: 'Spa & Massage',
    description: 'Relaxing body therapies that melt tension and restore calm.',
  },
  {
    icon: Smile,
    title: 'Bridal Packages',
    description: 'Trial sessions and on-the-day styling for you and your party.',
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-blush/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-rosegold">
            What we do
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium text-plum sm:text-5xl">
            Our services
          </h2>
          <p className="mt-4 leading-relaxed text-plum-soft">
            A carefully curated menu of beauty treatments, delivered with gentle
            attention to detail.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <article className="group h-full rounded-3xl border border-white/70 bg-white/70 p-8 shadow-card backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blush to-dusty-light text-rosegold-dark transition-transform duration-500 group-hover:scale-110">
                  <service.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-plum">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-plum-soft">
                  {service.description}
                </p>
                <a
                  href="#appointment"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-rosegold transition-colors hover:text-plum"
                >
                  Book this
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
