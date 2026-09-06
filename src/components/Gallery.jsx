import Reveal from './Reveal';
import { ArrowRight } from './icons';

const items = [
  {
    img: '/images/gallery-1.webp',
    name: 'AHMED T.',
    duration: '14 months',
    goal: '+40kg total',
  },
  {
    img: '/images/gallery-2.webp',
    name: 'FATIMA M.',
    duration: '11 months',
    goal: '18kg Fat Loss',
  },
  {
    img: '/images/gallery-3.webp',
    name: 'KAMRAN H.',
    duration: '8 months',
    goal: 'Body recomp',
  },
  {
    img: '/images/gallery-4.webp',
    name: 'BILAL S.',
    duration: '6 months',
    goal: 'Olympic Lift PRs',
  },
  {
    img: '/images/gallery-5.webp',
    name: 'NADIA A.',
    duration: '12 months',
    goal: 'Endurance gain',
  },
  {
    img: '/images/gallery-6.webp',
    name: 'OMAR R.',
    duration: '9 months',
    goal: 'Combat ready',
  },
  {
    img: '/images/gallery-7.webp',
    name: 'AYESHA J.',
    duration: '5 months',
    goal: 'First pull up',
  },
  {
    img: '/images/gallery-8.webp',
    name: 'HAMZA K.',
    duration: '15 months',
    goal: '24kg Lean',
  },
  {
    img: '/images/gallery-9.webp',
    name: 'TARIQ A.',
    duration: '7 months',
    goal: 'Powerlifting meet',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-dark-bg py-24 md:py-32 overflow-hidden">
      <div className="container-custom">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="section-heading mt-5">
              Real members.{' '}
              <span className="gold-gradient-text">Real results.</span>
            </h2>
            <p className="mt-5 text-white/60 font-body text-lg">
              No filters. No tricks. Just consistent work and expert guidance.
            </p>
          </div>
        </Reveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {items.map((item, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <figure className="gallery-item relative mb-5 break-inside-avoid overflow-hidden group cursor-pointer">
                <img
                  src={item.img}
                  alt={`${item.name} transformation`}
                  loading="lazy" decoding="async"
                  className="w-full h-auto object-cover block transition-transform duration-700 group-hover:scale-105 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                <figcaption className="absolute inset-x-0 bottom-0 p-5 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="font-display text-xl text-white tracking-[0.1em]">
                    {item.name}
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-white/65 font-body">
                    <span>{item.duration}</span>
                    <span className="w-1 h-1 rounded-full bg-gold" />
                    <span className="text-gold">{item.goal}</span>
                  </div>
                </figcaption>

                {/* Animated gold sweep border */}
                <span className="gallery-border pointer-events-none absolute inset-0 border border-transparent" />
                <span className="pointer-events-none absolute inset-0 ring-0 group-hover:ring-1 ring-gold/60 transition-all duration-300" />
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 text-gold uppercase tracking-[0.25em] text-sm font-body hover:text-gold-light transition-colors"
          >
            See all 200+ transformations
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
