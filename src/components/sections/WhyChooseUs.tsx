import { Heart, Users, Stethoscope, Star } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Years of Trusted Care' },
  { value: '2,000+', label: 'Families Served' },
  { value: '98%', label: 'Patient Satisfaction' },
  { value: '4.9★', label: 'Average Rating' },
];

const pillars = [
  {
    icon: Heart,
    heading: 'We genuinely care',
    body:
      'Our doctors take time to listen — really listen. No rushed visits, no generic advice. Every patient is treated as an individual.',
  },
  {
    icon: Users,
    heading: 'A team you can trust',
    body:
      'Our physicians are certified, experienced, and deeply committed to delivering the highest standard of family medicine.',
  },
  {
    icon: Stethoscope,
    heading: 'Modern, evidence-based care',
    body:
      'We combine clinical expertise with a human-centred approach — up-to-date treatments delivered with warmth.',
  },
  {
    icon: Star,
    heading: 'Consistently excellent outcomes',
    body:
      'With a 4.9-star rating and thousands of loyal patients, our results speak for themselves.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad bg-sage-500 text-white overflow-hidden relative">
      {/* Decorative blob */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-sage-400 opacity-40 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sage-600 opacity-40 pointer-events-none" />

      <div className="container-base relative z-10">
        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display font-bold text-4xl md:text-5xl text-white mb-1">{value}</p>
              <p className="text-sage-100 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: heading */}
          <div>
            <span className="text-xs font-semibold tracking-widest text-sage-200 uppercase mb-3 block">
              Why Vithara Care
            </span>
            <h2 className="heading-display text-3xl md:text-4xl text-white mb-5 leading-snug">
              Because You Deserve a Clinic That Truly Cares
            </h2>
            <p className="text-sage-100 text-lg leading-relaxed mb-8">
              We built Vithara Care around one question: &ldquo;What would the ideal family clinic feel like?&rdquo; The answer shaped everything — from our doctors to our waiting room.
            </p>
            <a
              href="#book"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-sage-600 font-semibold text-sm tracking-wide hover:bg-cream-100 transition-colors duration-300 shadow-soft"
            >
              Book Your Visit
            </a>
          </div>

          {/* Right: pillars */}
          <div className="grid sm:grid-cols-2 gap-5">
            {pillars.map(({ icon: Icon, heading, body }) => (
              <div
                key={heading}
                className="bg-sage-600/60 backdrop-blur-sm rounded-3xl p-6 hover:bg-sage-600/80 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-sage-400/50 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-display font-semibold text-white text-base mb-2">{heading}</h3>
                <p className="text-sage-100 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
