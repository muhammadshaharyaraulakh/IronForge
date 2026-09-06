import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  TiktokIcon,
  PhoneIcon,
  MailIcon,
  PinIcon,
  ClockIcon,
  ArrowRight
} from './icons';

const explore = ['About', 'Classes', 'Trainers', 'Pricing', 'Schedule', 'Blog', 'Careers'];
const services = [
  'Personal Training',
  'Group Classes',
  'Nutrition Coaching',
  'Corporate Wellness',
  'Online Programs',
  'Gift Cards',
];

export default function Footer() {
  return (
    <footer className="bg-dark-deeper border-t border-gold/30 pt-20">
      <div className="container-custom grid lg:grid-cols-4 md:grid-cols-2 gap-12 pb-14">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-gold">
            <span className="font-display text-3xl tracking-[0.08em]">IRONFORGE</span>
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gold/70 font-body">
            Forge your legacy. One rep at a time.
          </p>
          <p className="mt-5 text-white/55 text-sm leading-relaxed font-body max-w-xs">
            Islamabad’s premier elite training facility, built for those who
            refuse to settle.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[InstagramIcon, FacebookIcon, YoutubeIcon, TiktokIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Social"
                className="w-10 h-10 grid place-items-center border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all hover:scale-110"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <FooterCol heading="Explore" items={explore} />

        {/* Services */}
        <FooterCol heading="Services" items={services} />

        {/* Contact */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.35em] text-gold font-body mb-5">
            Contact Info
          </h4>
          <div className="space-y-3.5 text-sm font-body">
            <div className="font-display text-white text-lg tracking-wider">IRONFORGE GYM</div>
            
            <div className="flex items-start gap-2.5 text-white/75">
              <PinIcon className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>College Road, F 7 Markaz, Islamabad</span>
            </div>

            <div className="flex items-center gap-2.5 text-white/75">
              <PhoneIcon className="w-4 h-4 text-gold shrink-0" />
              <a href="tel:+92511114766" className="hover:text-gold transition-colors font-medium">
                +92 51 111 4766
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-white/75">
              <MailIcon className="w-4 h-4 text-gold shrink-0" />
              <a href="mailto:train@ironforge.pk" className="hover:text-gold transition-colors">
                train@ironforge.pk
              </a>
            </div>

            <div className="pt-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=F-7+Markaz+Islamabad+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold text-black rounded-sm font-bold uppercase tracking-[0.12em] text-xs hover:opacity-95 transition-opacity"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-gold font-body pt-2 border-t border-gold/15">
              <ClockIcon className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>24/7 Member Access Available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/45 font-body">
          <span>© 2025 IronForge Gym. All rights reserved.</span>
          <span>Made in Islamabad</span>
          <div className="flex items-center gap-5">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold">
              Terms
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ heading, items }) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-[0.35em] text-gold font-body mb-5">
        {heading}
      </h4>
      <ul className="space-y-3 text-sm text-white/65 font-body">
        {items.map((label) => (
          <li key={label}>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="hover:text-gold transition-colors duration-300"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
