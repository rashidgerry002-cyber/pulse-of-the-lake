import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import GrainOverlay from '@/components/ui/GrainOverlay';
import AdminButton from '@/components/ui/AdminButton';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Pulse Of The Lake — Crafting Experiences That Last Forever',
  description:
    'Western Kenya\'s premier luxury event management and entertainment brand. Music, culture, nightlife, themed experiences, and unforgettable celebrations in Western Kenya.',
  keywords:
    'event planning Kenya, luxury events Western Kenya, wedding planner Kenya, DJ events Kenya, Amapiano Kenya, concert organizer Kenya',
  openGraph: {
    title: 'Pulse Of The Lake',
    description: 'Crafting Experiences That Last Forever.',
    type: 'website',
    locale: 'en_KE',
    siteName: 'Pulse Of The Lake',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pulse Of The Lake',
    description: 'Crafting Experiences That Last Forever.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Jost:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-cream antialiased">
        <GrainOverlay />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AdminButton />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111',
              color: '#f0ead8',
              border: '1px solid rgba(212,168,67,0.3)',
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.875rem',
            },
          }}
        />
      </body>
    </html>
  );
}
