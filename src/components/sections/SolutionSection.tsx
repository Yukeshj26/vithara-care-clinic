import { CheckCircle2 } from 'lucide-react';

const solutions = [
  'Experienced, compassionate doctors who listen',
  'Friendly consultations with no rushing',
  'Clean, modern, and comfortable environment',
  'Easy online appointment booking',
  'Family-focused care for all ages',
  'Transparent, jargon-free communication',
];

export default function SolutionSection() {
  return (
    <section className="section-pad bg-cream-100">
      <div className="container-base">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[2.5rem] overflow-hidden shadow-card aspect-[4/3.5]">
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80"
                alt="Warm clinic consultation"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Accent block */}
            <div className="absolute -bottom-5 -right-5 bg-sage-400 text-white rounded-2xl px-6 py-4 shadow-soft">
              <p className="text-xs font-semibold opacity-80 mb-0.5">Our Approach</p>
              <p className="text-sm font-display font-bold leading-snug">
                Patient-First,
                <br />
                Always.
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-xs font-semibold tracking-widest text-sage-500 uppercase mb-3 block">
              Our Promise
            </span>
            <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-5">
              A Clinic That Feels Like{' '}
              <span className="text-sage-500">Home</span>
            </h2>
            <p className="text-warmgray-500 text-lg leading-relaxed mb-8">
              Vithara Care Clinic was built on a simple belief — that great healthcare starts with genuine human
              connection. Every visit is designed to feel warm, unhurried, and deeply personal.
            </p>
            <ul className="flex flex-col gap-3 mb-9">
              {solutions.map((s) => (
                <li key={s} className="flex items-start gap-3 text-warmgray-700 text-sm">
                  <CheckCircle2 size={18} className="text-sage-500 mt-0.5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
            <a href="#book" className="btn-primary">
              Experience the Difference
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
