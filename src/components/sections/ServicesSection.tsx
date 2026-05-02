import { Stethoscope, Baby, Activity, Users, Heart, Calendar } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Consultation',
    desc: 'Comprehensive health assessments and treatment for everyday ailments — handled with care and thoroughness.',
    color: 'bg-sage-100 text-sage-600',
  },
  {
    icon: Baby,
    title: 'Pediatric Care',
    desc: 'Gentle, child-friendly consultations for your little ones, from newborns to teenagers.',
    color: 'bg-terracotta-50 text-terracotta-500',
  },
  {
    icon: Activity,
    title: 'Preventive Checkups',
    desc: 'Annual wellness screenings and health monitoring to help you stay ahead of potential concerns.',
    color: 'bg-cream-300 text-warmgray-600',
  },
  {
    icon: Users,
    title: 'Family Healthcare',
    desc: 'One trusted clinic for every member of your family — a continuity of care you can rely on.',
    color: 'bg-sage-100 text-sage-600',
  },
  {
    icon: Heart,
    title: 'Wellness Support',
    desc: 'Lifestyle guidance, nutrition advice, and mental wellness check-ins for a healthier you.',
    color: 'bg-terracotta-50 text-terracotta-500',
  },
  {
    icon: Calendar,
    title: 'Follow-Up Care',
    desc: 'Post-consultation follow-ups, medication reviews, and long-term health journey support.',
    color: 'bg-cream-300 text-warmgray-600',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad bg-cream-200">
      <div className="container-base">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-widest text-sage-500 uppercase mb-3 block">
            What We Offer
          </span>
          <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-4">
            Services Designed Around Your Family
          </h2>
          <p className="text-warmgray-500 text-lg leading-relaxed">
            From routine wellness to specialised family care — all under one compassionate roof.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="bg-white rounded-3xl p-7 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 group"
            >
              <span className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${color}`}>
                <Icon size={22} />
              </span>
              <h3 className="font-display font-semibold text-warmgray-800 text-lg mb-2">{title}</h3>
              <p className="text-warmgray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
