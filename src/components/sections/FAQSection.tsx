'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need an appointment or can I walk in?',
    a: 'Both are welcome! We recommend booking an appointment to minimise wait time, but walk-ins are always accepted subject to doctor availability. You can book online, by phone, or at our reception.',
  },
  {
    q: 'What age groups do you treat?',
    a: 'We are a full-spectrum family clinic. We see patients from newborns right through to senior citizens. All members of your family are welcome under one roof.',
  },
  {
    q: 'How long does a typical consultation take?',
    a: 'We allocate at least 20–30 minutes per consultation. We believe in unhurried care, so your doctor will never rush through your appointment.',
  },
  {
    q: 'Do you offer home visits or teleconsultations?',
    a: 'Yes — teleconsultations are available for follow-up visits, minor concerns, and medication reviews. Home visits can be arranged for senior patients or those with mobility challenges on request.',
  },
  {
    q: 'What health insurance plans do you accept?',
    a: 'We accept most major insurance plans and TPA networks. Please call our clinic to confirm your specific provider. We also offer clear, transparent self-pay rates.',
  },
  {
    q: 'How do I access my medical records?',
    a: 'All your records are maintained securely in our system. You can request a copy at the front desk or ask your doctor during a visit. We maintain complete confidentiality.',
  },
  {
    q: 'Is the clinic accessible for elderly or differently-abled patients?',
    a: 'Absolutely. Our clinic is fully accessible with ground-level access, comfortable seating, and staff who are trained to support patients with special needs.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-cream-200">
      <div className="container-base">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <span className="text-xs font-semibold tracking-widest text-sage-500 uppercase mb-3 block">
              FAQ
            </span>
            <h2 className="heading-display text-3xl md:text-4xl text-warmgray-900 mb-5">
              Questions You Might Have
            </h2>
            <p className="text-warmgray-500 text-lg leading-relaxed mb-8">
              Everything you need to know before your first (or next) visit to Vithara Care Clinic.
            </p>
            <div className="bg-white rounded-3xl p-6 shadow-soft">
              <p className="text-sm text-warmgray-600 mb-1 font-medium">Still have questions?</p>
              <p className="text-warmgray-400 text-sm mb-4">Our team is happy to help you directly.</p>
              <a href="tel:+919884935516" className="btn-primary text-sm">
                Call Us Now
              </a>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl shadow-soft overflow-hidden transition-all duration-300 ${
                  open === i ? 'shadow-card' : ''
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-semibold text-warmgray-800 text-sm md:text-base leading-snug">
                    {faq.q}
                  </span>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-sage-50 flex items-center justify-center">
                    {open === i ? (
                      <Minus size={16} className="text-sage-600" />
                    ) : (
                      <Plus size={16} className="text-sage-600" />
                    )}
                  </span>
                </button>
                {open === i && (
                  <div className="px-6 pb-6">
                    <p className="text-warmgray-500 text-sm leading-relaxed border-t border-cream-200 pt-4">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
