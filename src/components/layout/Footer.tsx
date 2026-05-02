import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react';

const footerLinks = {
  Services: [
    'General Consultation',
    'Pediatric Care',
    'Preventive Checkups',
    'Family Healthcare',
    'Wellness Support',
  ],
  'Quick Links': ['About Us', 'Why Vithara', 'How It Works', 'Testimonials', 'FAQ'],
};

export default function Footer() {
  return (
    <footer className="bg-warmgray-800 text-warmgray-300">
      <div className="container-base py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src="/vithara_logo.png"
                alt="Vithara Care Clinic"
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-warmgray-400 mb-5">
              Compassion · Care · Community. Your family&apos;s health, our heartfelt commitment.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <span className="flex items-center gap-2">
                <Phone size={15} className="text-sage-400 shrink-0" />
                +91 98849 35516
              </span>
              <span className="flex items-center gap-2">
                <Mail size={15} className="text-sage-400 shrink-0" />
                hello@vitharacare.in
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-sage-400 shrink-0" />
                12, Wellness Street, Chennai
              </span>
              <span className="flex items-center gap-2">
                <Clock size={15} className="text-sage-400 shrink-0" />
                Mon–Sat: 8 AM – 8 PM
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white text-sm mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-warmgray-400 hover:text-sage-300 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Book a Visit</h4>
            <p className="text-sm text-warmgray-400 mb-5">
              Ready to experience healthcare that truly cares? Book your appointment today.
            </p>
            <a href="#book" className="btn-primary text-xs">
              Book Appointment
            </a>
          </div>
        </div>

        <div className="border-t border-warmgray-700 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warmgray-500">
          <p>© 2025 Vithara Care Clinic. All rights reserved.</p>
          <p>
            Made with{' '}
            <Heart size={11} className="inline text-terracotta-400 fill-terracotta-400" />{' '}
            for every patient
          </p>
        </div>
      </div>
    </footer>
  );
}
