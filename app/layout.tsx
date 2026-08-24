import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Open_Sans } from 'next/font/google';
import { CartProvider } from '@/lib/cart-context';
import { Toaster } from '@/components/ui/sonner';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://firstcupethiopian.com'),
  title: {
    default: 'First Cup Ethiopian Restaurant — Authentic Ethiopian Cuisine & Coffee',
    template: '%s | First Cup Ethiopian',
  },
  description:
    'Experience the authentic taste of Ethiopia. Traditional injera, fiery berbere stews, and the legendary Ethiopian coffee ceremony.',
  keywords: [
    'Ethiopian restaurant',
    'Ethiopian food',
    'injera',
    'doro wat',
    'coffee ceremony',
    'Ethiopian cuisine',
    'vegan Ethiopian',
    'First Cup Ethiopian',
  ],
  openGraph: {
    title: 'First Cup Ethiopian Restaurant — Authentic Ethiopian Cuisine & Coffee',
    description:
      'Experience the authentic taste of Ethiopia. Order online or reserve your table.',
    type: 'website',
    locale: 'en_US',
    siteName: 'First Cup Ethiopian',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'First Cup Ethiopian Restaurant',
    description:
      'Experience the authentic taste of Ethiopia. Order online or reserve your table.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${openSans.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased">
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
