import { Smile, Clock3, ShieldCheck, PhoneCall, Leaf, Award } from 'lucide-react';

const benefits = [
  {
    icon: Smile,
    title: 'Warm, Welcoming Atmosphere',
    desc: 'From the moment you step in, our clinic feels calm, friendly, and comforting — not clinical or cold.',
  },
  {
    icon: Clock3,
    title: 'Minimal Wait Times',
    desc: 'We respect your schedule. Our appointment system is designed to get you seen on time, every time.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified & Experienced Doctors',
    desc: 'Our team of qualified physicians brings years of trusted experience across all life stages.',
  },
  {
    icon: PhoneCall,
    title: 'Easy Appointment Booking',
    desc: 'Book online, call us, or walk in — getting care should never be complicated.',
  },
  {
    icon: Leaf,
    title: 'Holistic, Preventive Focus',
    desc: 'We look beyond symptoms to understand your lifestyle and guide you toward lasting wellness.',
  },
  {
    icon: Award,
    title: '4.9★ Patient Satisfaction',
    desc: 'Over 2,000 families rate us among the most trusted clinics in the city — and we are proud of that.',
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="section-pad bg-cream-100">
      <div className="container-base">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-widest text-terracotta-500 uppercase mb-3 block">
            Why It Matters
          </span>
          <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-4">
            Benefits That Go{' '}
            <span className="text-sage-500">Beyond a Prescription</span>
          </h2>
          <p className="text-warmgray-500 text-lg leading-relaxed">
            Every aspect of Vithara Care is designed to make your health journey easier, kinder, and more meaningful.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="group relative bg-white rounded-3xl p-7 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Subtle top accent */}
              <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-sage-200 via-sage-400 to-sage-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="w-12 h-12 rounded-2xl bg-sage-50 flex items-center justify-center mb-5 group-hover:bg-sage-100 transition-colors duration-300">
                <Icon size={22} className="text-sage-500" />
              </div>
              <h3 className="font-display font-semibold text-warmgray-800 text-lg mb-2">{title}</h3>
              <p className="text-warmgray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
