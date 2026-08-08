import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { company } from '@/lib/company';
import ClientLayout from './ClientLayout';
import './globals.css';
import FloatingCTA from "@/components/floatingCTA";

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} | Pooja, Astrology & Sacred Guidance`,
    template: `%s | ${company.name}`,
  },
  description: `${company.name} makes it simple to arrange meaningful Hindu ceremonies, live online poojas, Vedic astrology consultations and temple offerings with trusted priests.`, 
  generator: 'v0.app',
};

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#5f2b24',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${playfair.variable} ${inter.variable}`}>
      <body className="bg-background font-sans antialiased">
        <ClientLayout>{children}

        </ClientLayout>
        <FloatingCTA />
      </body>
    </html>
  );
}
