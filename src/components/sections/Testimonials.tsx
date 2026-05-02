'use client';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Priya Ramachandran',
    role: 'Mother of two, Chennai',
    avatar: 'PR',
    rating: 5,
    text: 'Vithara Care is the first clinic where my kids actually feel comfortable. Dr. Nair takes so much time with them — no rushing, just genuine care. We won\'t go anywhere else.',
  },
  {
    name: 'Suresh Balakrishnan',
    role: 'Patient since 2021',
    avatar: 'SB',
    rating: 5,
    text: 'After years of feeling like just a number at other clinics, coming here felt like a breath of fresh air. The entire team listens, explains clearly, and actually follows up.',
  },
  {
    name: 'Meera Iyer',
    role: 'Senior citizen, T. Nagar',
    avatar: 'MI',
    rating: 5,
    text: 'As an elderly patient, I need doctors who are patient and understanding. Vithara Care exceeds my expectations every single time. Clean, calm, and caring.',
  },
  {
    name: 'Arjun Krishnamurthy',
    role: 'Working professional',
    avatar: 'AK',
    rating: 5,
    text: 'I appreciate how easy it is to book and how punctual they are. My appointment was at 10 AM and I was seen exactly on time. That respect for my schedule means everything.',
  },
  {
    name: 'Divya Shankar',
    role: 'Parent, Adyar',
    avatar: 'DS',
    rating: 5,
    text: 'The paediatric consultations here are exceptional. The doctors have a wonderful way with children. My daughter used to cry at clinics — now she looks forward to visits!',
  },
  {
    name: 'Rajan Pillai',
    role: 'Retired teacher',
    avatar: 'RP',
    rating: 5,
    text: 'Four years as a patient and I still feel the same warmth on every visit. The continuity of care is remarkable — they remember every detail about my health history.',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="section-pad bg-cream-100">
      <div className="container-base">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-widest text-terracotta-500 uppercase mb-3 block">
            Patient Stories
          </span>
          <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-4">
            Trusted by Families Across Chennai
          </h2>
          <p className="text-warmgray-500 text-lg leading-relaxed">
            Don&apos;t take our word for it — here&apos;s what our patients and their families say about their experience.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-white rounded-[2.5rem] shadow-card p-8 md:p-12 relative">
            <Quote size={40} className="text-sage-100 absolute top-8 left-8" />
            <div className="flex gap-1 mb-5 relative z-10">
              {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                <Star key={i} size={18} className="text-terracotta-400 fill-terracotta-400" />
              ))}
            </div>
            <blockquote className="text-warmgray-700 text-lg md:text-xl leading-relaxed font-medium mb-7 relative z-10">
              &ldquo;{testimonials[active].text}&rdquo;
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center font-display font-bold text-sage-600 text-sm">
                {testimonials[active].avatar}
              </div>
              <div>
                <p className="font-display font-semibold text-warmgray-800">{testimonials[active].name}</p>
                <p className="text-sm text-warmgray-400">{testimonials[active].role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Selector dots & names */}
        <div className="flex flex-wrap justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border-2 transition-all duration-200 text-sm font-medium ${
                active === i
                  ? 'border-sage-400 bg-sage-50 text-sage-700'
                  : 'border-warmgray-200 text-warmgray-500 hover:border-sage-300'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-sage-100 flex items-center justify-center text-xs font-bold text-sage-600">
                {t.avatar}
              </span>
              {t.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
