import { CalendarCheck, ClipboardList, Stethoscope, HeartPulse } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: CalendarCheck,
    title: 'Book Your Appointment',
    desc: 'Choose a convenient slot online, over the phone, or just walk in. We make access effortless.',
  },
{
  step: '02',
  icon: ClipboardList,
  title: 'Share Your Concerns',
  desc: "Tell us what's on your mind — no concern is too small. Our doctors listen fully before responding.",
},
  {
    step: '03',
    icon: Stethoscope,
    title: 'Receive Personalised Care',
    desc: 'Get a thorough consultation, clear diagnosis, and a treatment plan built around your specific needs.',
  },
  {
    step: '04',
    icon: HeartPulse,
    title: 'Ongoing Support',
    desc: 'We follow up, track your progress, and remain your healthcare partner for the long journey ahead.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-cream-200">
      <div className="container-base">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-widest text-sage-500 uppercase mb-3 block">
            The Process
          </span>
          <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-4">
            Getting Care Has Never Been Simpler
          </h2>
          <p className="text-warmgray-500 text-lg leading-relaxed">
            Four easy steps stand between you and the compassionate care you deserve.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-0.5 bg-gradient-to-r from-sage-200 via-sage-400 to-sage-200 z-0" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map(({ step, icon: Icon, title, desc }, i) => (
              <div key={step} className="flex flex-col items-center text-center group reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div className="w-28 h-28 rounded-full bg-white shadow-card flex items-center justify-center group-hover:shadow-warm transition-shadow duration-300">
                    <Icon size={34} className="text-sage-500" />
                  </div>
                  {/* Step number */}
                  <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-terracotta-500 text-white text-xs font-display font-bold flex items-center justify-center shadow-warm">
                    {step}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-warmgray-800 text-lg mb-2">{title}</h3>
                <p className="text-warmgray-500 text-sm leading-relaxed max-w-[220px]">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a href="#book" className="btn-primary text-base px-8 py-4">
            Start With a Booking
          </a>
        </div>
      </div>
    </section>
  );
}
