import { Reveal } from './Reveal';

const images = [
  {
    src: 'https://images.pexels.com/photos/37229301/pexels-photo-37229301.jpeg?auto=compress&cs=tinysrgb&w=700',
    alt: 'Woman receiving a soothing facial treatment',
    span: 'row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/14396082/pexels-photo-14396082.jpeg?auto=compress&cs=tinysrgb&w=700',
    alt: 'Manicured hands with pink nail art',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/5368633/pexels-photo-5368633.jpeg?auto=compress&cs=tinysrgb&w=700',
    alt: 'Makeup artist applying eyeshadow',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&w=700',
    alt: 'Salon interior with sleek chairs and illuminated mirrors',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/15685120/pexels-photo-15685120.jpeg?auto=compress&cs=tinysrgb&w=700',
    alt: 'Stylist curling a client’s hair',
    span: '',
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-blush/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-rosegold">
            Gallery
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium text-plum sm:text-5xl">
            Inside the studio
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {images.map((image, i) => (
            <Reveal key={image.src} delay={(i % 4) * 80} className={image.span}>
              <div className="group h-full overflow-hidden rounded-2xl shadow-card">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    image.span ? 'h-full min-h-[320px]' : 'aspect-square'
                  }`}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
