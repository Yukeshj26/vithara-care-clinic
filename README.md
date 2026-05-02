# Vithara Care Clinic

A warm, modern Next.js 14 landing page for a family healthcare clinic.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React
- **Animation**: CSS animations + Intersection Observer
- **Fonts**: Manrope (display) + DM Sans (body) via Google Fonts

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata & ScrollReveal
│   └── page.tsx            # Home page — assembles all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky nav with scroll detection
│   │   ├── Footer.tsx       # Footer with links & contact info
│   │   ├── BookingModal.tsx # 2-step appointment booking modal
│   │   └── ScrollReveal.tsx # Global scroll-based reveal provider
│   └── sections/
│       ├── Hero.tsx          # Hero with floating cards & booking trigger
│       ├── ProblemSection.tsx
│       ├── SolutionSection.tsx
│       ├── ServicesSection.tsx
│       ├── BenefitsSection.tsx
│       ├── WhyChooseUs.tsx
│       ├── HowItWorks.tsx
│       ├── Testimonials.tsx
│       ├── FAQSection.tsx
│       └── CTABanner.tsx
└── styles/
    └── globals.css          # Tailwind base + custom utilities + animations
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Key Features

- **Booking Modal**: 2-step appointment form (personal details → date/time picker) with success state
- **Scroll Animations**: `.reveal` class elements animate in as user scrolls
- **Sticky Navbar**: Transparent on top, frosted glass on scroll
- **Interactive Testimonials**: Click-to-switch patient quotes
- **Accordion FAQ**: Smooth open/close with keyboard accessibility
- **Responsive**: Mobile-first design across all breakpoints

## Design Tokens

All colors, fonts, shadows and spacing are defined in `tailwind.config.js`:
- **Cream palette** — warm off-white backgrounds
- **Sage palette** — primary green brand color  
- **Terracotta palette** — accent/CTA color
- **Warmgray palette** — text and neutral UI elements

## Customization

- Update clinic details (phone, address, hours) in `Footer.tsx` and `CTABanner.tsx`
- Add real doctor photos by replacing Unsplash URLs in `Hero.tsx` and `SolutionSection.tsx`
- Configure form submission in `BookingModal.tsx` (currently a UI mock — wire to your backend/API)
- Adjust time slots and services in `BookingModal.tsx`
