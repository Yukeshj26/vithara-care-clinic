'use client';
import { useState } from 'react';
import { ArrowRight, Phone, Shield, Star, Users } from 'lucide-react';
import BookingModal from '@/components/layout/BookingModal';

const trustBadges = [
  { icon: Shield, label: 'Certified Doctors' },
  { icon: Star, label: '4.9 / 5 Rating' },
  { icon: Users, label: '2000+ Families' },
];

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <section className="relative min-h-screen flex items-center overflow-hidden bg-cream-100 pt-20">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-sage-100 opacity-60 translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-terracotta-50 opacity-70 -translate-x-1/4 translate-y-1/4 pointer-events-none" />

        <div className="container-base relative z-10 grid lg:grid-cols-2 gap-14 lg:gap-10 items-center py-16 md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-600 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide mb-6 fade-in-up">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-500 animate-pulse" />
              Now Accepting New Patients
            </div>

            <h1
              className="heading-display text-4xl sm:text-5xl lg:text-[3.4rem] text-warmgray-900 mb-6 fade-in-up"
              style={{ animationDelay: '0.1s', lineHeight: 1.15 }}
            >
              Healthcare That Feels{' '}
              <span className="relative inline-block text-sage-500">
                Personal
                <svg viewBox="0 0 200 12" className="absolute -bottom-1 left-0 w-full" preserveAspectRatio="none">
                  <path d="M2 8 Q50 2 100 8 Q150 14 198 6" stroke="#72A880" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>{' '}
              &amp; Caring
            </h1>

            <p className="text-lg text-warmgray-500 leading-relaxed mb-8 max-w-lg fade-in-up" style={{ animationDelay: '0.2s' }}>
              At Vithara Care Clinic, we believe every patient deserves warmth, attention, and genuine
              compassion — not just a prescription. Your family&apos;s wellbeing is our heartfelt commitment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 fade-in-up" style={{ animationDelay: '0.3s' }}>
              <button onClick={() => setModalOpen(true)} className="btn-primary text-base px-8 py-4 justify-center">
                Book Appointment <ArrowRight size={18} />
              </button>
              <a href="tel:+919884935516" className="btn-secondary text-base px-8 py-4 justify-center md:hidden">
                <Phone size={18} /> Contact Clinic
              </a>
            </div>

            <div className="flex flex-wrap gap-4 fade-in-up" style={{ animationDelay: '0.4s' }}>
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-soft text-sm text-warmgray-600 font-medium">
                  <Icon size={15} className="text-sage-500" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="relative fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-card aspect-[4/4.5] lg:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
                alt="Doctor consulting patient warmly"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-warmgray-900/30 via-transparent to-transparent" />
            </div>

            <div className="absolute -top-4 -left-4 md:-left-8 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-3">
              <span className="text-2xl font-display font-bold text-sage-500">12+</span>
              <span className="text-xs text-warmgray-500 leading-tight">Years of<br />trusted care</span>
            </div>

            <div className="absolute -bottom-4 -right-4 md:-right-8 bg-terracotta-500 rounded-2xl shadow-warm px-4 py-3 flex items-center gap-3">
              <span className="text-2xl font-display font-bold text-white">98%</span>
              <span className="text-xs text-terracotta-100 leading-tight">Patient<br />Satisfaction</span>
            </div>


          </div>
        </div>
      </section>
    </>
  );
}
