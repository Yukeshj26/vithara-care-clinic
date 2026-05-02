import { Clock, UserX, SearchX, HeartHandshake } from 'lucide-react';

const concerns = [
  {
    icon: Clock,
    title: 'Long Waiting Times',
    body: 'We know your time is precious. Sitting in crowded waiting rooms for hours is the last thing you need when you are already unwell.',
  },
  {
    icon: UserX,
    title: 'Impersonal Experiences',
    body: 'Too many clinics feel rushed. Patients leave feeling like a number — not like a person who genuinely matters.',
  },
  {
    icon: SearchX,
    title: 'Hard to Find a Trusted Doctor',
    body: 'Finding a family doctor you can truly trust — someone who listens, remembers, and cares — should not be this difficult.',
  },
  {
    icon: HeartHandshake,
    title: 'Stress During Visits',
    body: 'Medical visits can feel anxious and overwhelming. You deserve a space that feels safe, calm, and comforting.',
  },
];

export default function ProblemSection() {
  return (
    <section className="section-pad bg-cream-200">
      <div className="container-base">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-widest text-terracotta-500 uppercase mb-3 block">
            We Understand
          </span>
          <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-4">
            Healthcare Can Sometimes Feel Overwhelming
          </h2>
          <p className="text-warmgray-500 text-lg leading-relaxed">
            You&apos;re not alone in these feelings. Many families share the same frustrations — and you deserve better.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {concerns.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-white rounded-3xl p-7 shadow-soft flex gap-5 items-start hover:shadow-card transition-shadow duration-300"
            >
              <span className="w-12 h-12 rounded-2xl bg-terracotta-50 flex items-center justify-center shrink-0">
                <Icon size={22} className="text-terracotta-500" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-warmgray-800 mb-2 text-lg">{title}</h3>
                <p className="text-warmgray-500 text-sm leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
