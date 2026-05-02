'use client';
import { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM',
];

const services = [
  'General Consultation',
  'Pediatric Care',
  'Preventive Checkup',
  'Family Healthcare',
  'Wellness Support',
  'Follow-Up Visit',
];

const today = new Date().toISOString().split('T')[0];

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  });

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/send-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      setSubmitted(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'Booking failed. Please try again.');
      } else {
        setError('Booking failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    setLoading(false);
    setError('');
    setForm({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-warmgray-900/50 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      {/* Modal */}
      <div className="relative bg-cream-50 rounded-[2rem] shadow-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-cream-50 rounded-t-[2rem] px-8 pt-8 pb-5 border-b border-cream-200 z-10">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display font-bold text-2xl text-warmgray-900">
                Book an Appointment
              </h2>
              <p className="text-warmgray-500 text-sm mt-1">
                {submitted
                  ? 'All done!'
                  : `Step ${step} of 2 — ${step === 1 ? 'Your Details' : 'Choose a Slot'}`}
              </p>
            </div>
            <button
              onClick={resetAndClose}
              className="p-2 rounded-xl text-warmgray-400 hover:bg-cream-200 hover:text-warmgray-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Progress bar */}
          {!submitted && (
            <div className="mt-4 h-1.5 rounded-full bg-cream-200">
              <div
                className="h-full rounded-full bg-sage-400 transition-all duration-500"
                style={{ width: step === 1 ? '50%' : '100%' }}
              />
            </div>
          )}
        </div>

        <div className="px-8 py-7">
          {submitted ? (
            /* ── Success state ── */
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-sage-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-sage-500" />
              </div>
              <h3 className="font-display font-bold text-2xl text-warmgray-900 mb-3">
                Appointment Requested!
              </h3>
              <p className="text-warmgray-500 leading-relaxed mb-2">
                Thank you,{' '}
                <strong className="text-warmgray-700">{form.name}</strong>. We&apos;ve received
                your request for{' '}
                <strong className="text-warmgray-700">{form.date}</strong> at{' '}
                <strong className="text-warmgray-700">{form.time}</strong>.
              </p>
              <p className="text-warmgray-400 text-sm mb-2">
                {form.email
                  ? `A confirmation email has been sent to ${form.email}.`
                  : 'Our team will confirm your appointment via SMS or call within 2 hours.'}
              </p>
              <p className="text-warmgray-400 text-sm mb-8">
                For any changes, call us at{' '}
                <span className="text-sage-600 font-medium">+91 98849 35516</span>.
              </p>
              <button onClick={resetAndClose} className="btn-primary mx-auto">
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {step === 1 ? (
                /* ── Step 1: Personal details ── */
                <div className="flex flex-col gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-2 tracking-wide uppercase">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-warmgray-400"
                      />
                      <input
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl border-2 border-cream-200 bg-white text-warmgray-800 text-sm focus:outline-none focus:border-sage-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-2 tracking-wide uppercase">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-warmgray-400"
                      />
                      <input
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98849 35516"
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl border-2 border-cream-200 bg-white text-warmgray-800 text-sm focus:outline-none focus:border-sage-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-2 tracking-wide uppercase">
                      Email Address{' '}
                      <span className="text-warmgray-400 normal-case font-normal">
                        (optional — for confirmation email)
                      </span>
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-warmgray-400"
                      />
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl border-2 border-cream-200 bg-white text-warmgray-800 text-sm focus:outline-none focus:border-sage-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-2 tracking-wide uppercase">
                      Type of Visit
                    </label>
                    <div className="relative">
                      <ChevronDown
                        size={16}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-warmgray-400 pointer-events-none"
                      />
                      <select
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-cream-200 bg-white text-warmgray-800 text-sm focus:outline-none focus:border-sage-400 transition-colors appearance-none"
                      >
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!form.name || !form.phone || !form.service}
                    className="btn-primary justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    Choose Date &amp; Time
                  </button>
                </div>
              ) : (
                /* ── Step 2: Date & time ── */
                <div className="flex flex-col gap-6">
                  {/* Date */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-2 tracking-wide uppercase">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-warmgray-400 pointer-events-none"
                      />
                      <input
                        name="date"
                        type="date"
                        required
                        value={form.date}
                        onChange={handleChange}
                        min={today}
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl border-2 border-cream-200 bg-white text-warmgray-800 text-sm focus:outline-none focus:border-sage-400 transition-colors cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Time slots */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-3 tracking-wide uppercase">
                      Preferred Time
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm({ ...form, time: slot })}
                          className={`px-3 py-2.5 rounded-xl text-xs font-semibold border-2 transition-all duration-200 ${
                            form.time === slot
                              ? 'border-sage-400 bg-sage-50 text-sage-700'
                              : 'border-cream-200 bg-white text-warmgray-600 hover:border-sage-300'
                          }`}
                        >
                          <Clock size={11} className="inline mr-1 mb-0.5" />
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-warmgray-600 mb-2 tracking-wide uppercase">
                      Additional Notes{' '}
                      <span className="text-warmgray-400 normal-case font-normal">(optional)</span>
                    </label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Brief description of your concern..."
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-cream-200 bg-white text-warmgray-800 text-sm focus:outline-none focus:border-sage-400 transition-colors resize-none"
                    />
                  </div>

                  {/* Error message */}
                  {error && (
                    <p className="text-red-500 text-xs text-center -mb-2 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                      {error}
                    </p>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      disabled={loading}
                      className="btn-secondary flex-1 justify-center disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={!form.date || !form.time || loading}
                      className="btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="animate-spin h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            />
                          </svg>
                          Booking...
                        </span>
                      ) : (
                        'Confirm Booking'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
