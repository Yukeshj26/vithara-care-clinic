import type { Metadata } from 'next';
import './globals.css';
import ScrollReveal from '@/components/layout/ScrollReveal';

export const metadata: Metadata = {
  title: 'Vithara Care Clinic – Compassionate Care for Every Generation',
  description:
    'A modern family healthcare clinic providing compassionate, accessible, and trustworthy medical care for individuals and families.',
  keywords: ['family clinic', 'healthcare', 'pediatric care', 'preventive health', 'doctor consultation'],
  icons: {
    icon: '/vithara_logo.png',
    apple: '/vithara_logo.png',
  },
  openGraph: {
    title: 'Vithara Care Clinic',
    description: 'Compassionate Care for Every Generation',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <ScrollReveal>{children}</ScrollReveal>
      </body>
    </html>
  );
}
