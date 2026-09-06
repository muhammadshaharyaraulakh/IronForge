import { useState } from 'react';
import Reveal from './Reveal';
import {
  PinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
  WhatsappIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  TiktokIcon,
  ArrowRight,
  CheckIcon,
  UserIcon,
  MessageSquareIcon,
} from './icons';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Membership',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!form.email.trim()) next.email = 'Required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Invalid email';
    if (!form.message.trim()) next.message = 'Required';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setForm({
        name: '',
        email: '',
        phone: '',
        interest: 'Membership',
        message: '',
      });
    }
  };

  return (
    <section id="contact" className="relative bg-dark-bg py-24 md:py-32 overflow-hidden">
      <div className="container-custom">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="section-heading">
              Find us. <span className="gold-gradient-text">Join us.</span>
            </h2>
            <p className="mt-4 text-white/60 font-body text-base max-w-lg mx-auto">
              Ready to start your transformation? Visit our facility in F 7 Markaz or send us a message below.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="bg-dark-card border border-gold/25 p-7 md:p-8 space-y-7 rounded-sm shadow-lg">
                <h3 className="font-display text-2xl text-white tracking-[0.08em] pb-4 border-b border-gold/15">
                  Direct Inquiries
                </h3>

                <ContactCard
                  icon={<PhoneIcon className="w-5 h-5 text-gold" />}
                  title="Phone & Helpline"
                  content={
                    <div>
                      <a
                        href="tel:+92511114766"
                        className="text-white hover:text-gold transition-colors font-medium text-lg block"
                      >
                        +92 51 111 4766
                      </a>
                      <span className="text-xs text-gold/75 uppercase tracking-wider block mt-0.5 font-body">
                        Toll Free Desk
                      </span>
                    </div>
                  }
                />

                <ContactCard
                  icon={<WhatsappIcon className="w-5 h-5 text-gold" />}
                  title="WhatsApp Support"
                  content={
                    <div>
                      <a
                        href="https://wa.me/923004766496"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-gold transition-colors font-medium text-base block"
                      >
                        +92 300 476 6496
                      </a>
                      <span className="text-xs text-white/50 block mt-0.5 font-body">
                        Instant responses for trial passes
                      </span>
                    </div>
                  }
                />

                <ContactCard
                  icon={<MailIcon className="w-5 h-5 text-gold" />}
                  title="Official Email"
                  content={
                    <div>
                      <a
                        href="mailto:train@ironforge.pk"
                        className="text-white hover:text-gold transition-colors font-medium text-base block"
                      >
                        train@ironforge.pk
                      </a>
                      <span className="text-xs text-white/50 block mt-0.5 font-body">
                        Inquiries, corporate, and billing
                      </span>
                    </div>
                  }
                />

                <ContactCard
                  icon={<ClockIcon className="w-5 h-5 text-gold" />}
                  title="Operating Schedule"
                  content={
                    <div className="space-y-1 text-sm text-white/75 font-body">
                      <div>Mon to Fri: 5:00 AM to 12:00 AM</div>
                      <div>Sat to Sun: 6:00 AM to 10:00 PM</div>
                      <div className="text-gold font-medium pt-1">
                        Active Members: 24/7 Keycard Access
                      </div>
                    </div>
                  }
                />

                <div className="pt-4 border-t border-gold/15">
                  <h4 className="text-[11px] uppercase tracking-[0.25em] text-gold font-body mb-3">
                    Connect On Social
                  </h4>
                  <div className="flex items-center gap-3">
                    {[
                      { icon: InstagramIcon, label: 'Instagram' },
                      { icon: FacebookIcon, label: 'Facebook' },
                      { icon: YoutubeIcon, label: 'Youtube' },
                      { icon: TiktokIcon, label: 'Tiktok' },
                    ].map(({ icon: Icon, label }, i) => (
                      <a
                        key={i}
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="w-10 h-10 grid place-items-center border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300 hover:scale-105"
                        aria-label={label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Enhanced Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-dark-card border border-gold/30 p-8 md:p-10 shadow-2xl relative"
              >
                <div className="flex items-center justify-between pb-6 mb-8 border-b border-gold/15">
                  <div>
                    <h3 className="font-display text-3xl text-white tracking-[0.06em]">
                      Book a Free Trial Session
                    </h3>
                    <p className="text-sm text-white/60 font-body mt-1">
                      No commitment required. Experience the IronForge standard firsthand.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <FormField
                    label="Full Name *"
                    error={errors.name}
                    icon={<UserIcon className="w-4 h-4 text-gold/70" />}
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Enter your full name"
                  />

                  {/* Email */}
                  <FormField
                    label="Email Address *"
                    type="email"
                    error={errors.email}
                    icon={<MailIcon className="w-4 h-4 text-gold/70" />}
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                  />

                  {/* Phone */}
                  <FormField
                    label="Phone Number"
                    type="tel"
                    icon={<PhoneIcon className="w-4 h-4 text-gold/70" />}
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="+92 300 0000000"
                  />

                  {/* Interest */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] uppercase tracking-[0.22em] text-gold font-body font-semibold">
                      I Am Interested In
                    </label>
                    <div className="relative">
                      <select
                        value={form.interest}
                        onChange={update('interest')}
                        className="w-full bg-black/60 border border-gold/30 text-white px-4 py-3.5 text-sm font-body outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="Membership" className="bg-dark-card text-white">Full Gym Membership</option>
                        <option value="Personal Training" className="bg-dark-card text-white">1 on 1 Personal Coaching</option>
                        <option value="Group Classes" className="bg-dark-card text-white">HIIT & Strength Classes</option>
                        <option value="Corporate Plans" className="bg-dark-card text-white">Corporate Wellness</option>
                      </select>
                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold">
                        <ArrowRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="mt-6 flex flex-col gap-2">
                  <label className="text-[11px] uppercase tracking-[0.22em] text-gold font-body font-semibold">
                    Message or Fitness Goal *
                  </label>
                  <div className="relative">
                    <textarea
                      rows="4"
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Tell us about your fitness background and goals..."
                      className="w-full bg-black/60 border border-gold/30 text-white p-4 text-sm font-body outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300 resize-none"
                    />
                  </div>
                  {errors.message && (
                    <span className="text-xs text-red-400 font-body">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-primary w-full mt-8 py-4 flex items-center justify-center gap-3 text-sm tracking-[0.2em] uppercase font-bold group"
                >
                  <span>Submit Inquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>

                {submitted && (
                  <div className="mt-5 p-4 border border-emerald-500/50 bg-emerald-950/40 text-emerald-300 flex items-center gap-3 text-sm font-body animate-in fade-in duration-300">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-black flex items-center justify-center shrink-0">
                      <CheckIcon className="w-3.5 h-3.5" />
                    </span>
                    <span>Thank you! Your trial request has been received. Our team will contact you within 24 hours.</span>
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>

        {/* HIGH-END REDESIGNED LOCATION & GET DIRECTIONS SECTION */}
        <div className="mt-20">
          <Reveal>
            <div className="relative border border-gold/30 bg-[#0c0c0c] overflow-hidden rounded-sm shadow-2xl">
              {/* Stylized Dark Map Canvas */}
              <div className="relative h-[380px] md:h-[440px] w-full bg-[#0a0a0a] overflow-hidden">
                {/* SVG Vector Map Topology (Islamabad Sector Grid aesthetic) */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-40"
                  viewBox="0 0 1200 600"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <pattern id="city-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#262626" strokeWidth="1" />
                    </pattern>
                    <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C8A84B" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Grid base */}
                  <rect width="1200" height="600" fill="url(#city-grid)" />

                  {/* Sector dividing boulevards */}
                  <path d="M0,180 L1200,180" stroke="#333333" strokeWidth="3" fill="none" />
                  <path d="M0,320 L1200,320" stroke="#C8A84B" strokeWidth="2" strokeDasharray="8 6" opacity="0.6" fill="none" />
                  <path d="M0,450 L1200,450" stroke="#333333" strokeWidth="3" fill="none" />
                  
                  {/* North-South avenues */}
                  <path d="M300,0 L300,600" stroke="#333333" strokeWidth="3" fill="none" />
                  <path d="M600,0 L600,600" stroke="#C8A84B" strokeWidth="2" strokeDasharray="8 6" opacity="0.6" fill="none" />
                  <path d="M900,0 L900,600" stroke="#333333" strokeWidth="3" fill="none" />

                  {/* Curved Margalla Road Topography */}
                  <path d="M0,80 Q400,40 800,90 T1200,60" stroke="#404040" strokeWidth="4" fill="none" opacity="0.7" />
                  <path d="M0,110 Q500,70 900,120 T1200,95" stroke="#2a2a2a" strokeWidth="2" fill="none" opacity="0.5" />

                  {/* Sector Labels */}
                  <text x="260" y="160" fill="#555" fontSize="12" fontFamily="sans-serif" letterSpacing="3">SECTOR F 6</text>
                  <text x="560" y="160" fill="#C8A84B" fontSize="13" fontFamily="sans-serif" fontWeight="bold" letterSpacing="4">SECTOR F 7</text>
                  <text x="860" y="160" fill="#555" fontSize="12" fontFamily="sans-serif" letterSpacing="3">SECTOR F 8</text>
                  <text x="560" y="430" fill="#555" fontSize="12" fontFamily="sans-serif" letterSpacing="3">BLUE AREA</text>

                  {/* Glow circle around gym */}
                  <circle cx="600" cy="300" r="180" fill="url(#map-glow)" />
                </svg>

                {/* Central Beacon / Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute w-28 h-28 rounded-full border border-gold/30 animate-ping opacity-40" />
                    <span className="absolute w-16 h-16 rounded-full bg-gold/20 animate-pulse" />
                    <div className="w-12 h-12 rounded-full bg-gold text-black flex items-center justify-center shadow-[0_0_25px_rgba(200,168,75,0.7)] z-10">
                      <PinIcon className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Floating Premium Location Card */}
                <div className="absolute bottom-5 left-5 right-5 md:left-8 md:bottom-8 md:right-auto md:max-w-md bg-dark-bg/95 backdrop-blur-md border border-gold/40 p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
                    <span className="text-xs uppercase tracking-[0.25em] text-gold font-body font-bold">
                      Flagship Facility
                    </span>
                  </div>

                  <div className="font-display text-2xl md:text-3xl text-white tracking-[0.06em]">
                    IRONFORGE GYM ISLAMABAD
                  </div>

                  <p className="text-sm text-white/75 font-body mt-2">
                    College Road, F 7 Markaz, Islamabad, 44000, Pakistan
                  </p>

                  <p className="text-xs text-white/50 font-body mt-1">
                    Opposite Safa Gold Mall • Dedicated Valet & Member Parking
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=F-7+Markaz+Islamabad+Pakistan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary py-2.5 px-5 text-xs tracking-[0.2em] uppercase font-bold inline-flex items-center gap-2 group"
                    >
                      <span>Get Directions</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </a>

                    <a
                      href="tel:+92511114766"
                      className="border border-gold/40 text-gold hover:bg-gold hover:text-black py-2.5 px-4 text-xs tracking-[0.15em] uppercase font-bold transition-all inline-flex items-center gap-2"
                    >
                      <PhoneIcon className="w-3.5 h-3.5" />
                      <span>Call Gym</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, title, content }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 shrink-0 grid place-items-center border border-gold/35 bg-black/40 text-gold shadow-sm">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="text-[11px] uppercase tracking-[0.22em] text-gold font-body font-semibold mb-1">
          {title}
        </h4>
        {content}
      </div>
    </div>
  );
}

function FormField({ label, type = 'text', value, onChange, placeholder, error, icon }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] uppercase tracking-[0.22em] text-gold font-body font-semibold">
        {label}
      </label>
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3.5 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-black/60 border ${
            error ? 'border-red-400' : 'border-gold/30'
          } text-white ${
            icon ? 'pl-10 pr-4' : 'px-4'
          } py-3.5 text-sm font-body outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300`}
        />
      </div>
      {error && <span className="text-xs text-red-400 font-body">{error}</span>}
    </div>
  );
}
