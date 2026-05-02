'use client';
import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import BookingModal from '@/components/layout/BookingModal';

export default function CTABanner() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <section id="book" className="section-pad bg-cream-100">
        <div className="container-base">
          <div className="relative bg-terracotta-500 rounded-[2.5rem] overflow-hidden px-8 py-16 md:px-16 md:py-20 text-center shadow-warm">
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-terracotta-400 opacity-40 pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-terracotta-600 opacity-40 pointer-events-none" />

            <div className="relative z-10">
              <span className="inline-block text-xs font-semibold tracking-widest text-terracotta-100 uppercase mb-4">
                Take the First Step
              </span>
              <h2 className="heading-display text-3xl md:text-5xl text-white mb-5 max-w-3xl mx-auto leading-snug">
                Your Family&apos;s Health Journey Starts with One Appointment
              </h2>
              <p className="text-terracotta-100 text-lg leading-relaxed max-w-xl mx-auto mb-10">
                Don&apos;t wait until something&apos;s wrong. Book a visit with Vithara Care today and experience
                healthcare that truly cares about you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-terracotta-600 font-semibold text-base tracking-wide hover:bg-cream-100 transition-colors duration-300 shadow-soft"
                >
                  Book Online <ArrowRight size={18} />
                </button>
                <a
                  href="tel:+919884935516"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-base tracking-wide hover:bg-terracotta-400 transition-colors duration-300"
                >
                  <Phone size={18} /> Contact Clinic
                </a>
              </div>
              <p className="text-terracotta-200 text-sm mt-8">
                Mon – Sat &nbsp;·&nbsp; 8 AM – 8 PM &nbsp;·&nbsp; 12, Wellness Street, Chennai
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
