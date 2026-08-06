import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Ascend Marketplace — Scale Your Amazon Business With Ex-Amazon Experts',
  description:
    'Ascend is a premium Amazon Marketplace Growth Agency helping ambitious brands dominate Amazon with advanced PPC, Listing Optimization, SEO, DSP, and Marketplace Growth Systems.',
  keywords: [
    'Amazon Agency',
    'Amazon PPC',
    'Amazon SEO',
    'Amazon DSP',
    'Marketplace Growth',
    'Amazon Consulting',
    'Listing Optimization',
  ],
  openGraph: {
    title: 'Ascend Marketplace — Amazon Growth, Engineered.',
    description:
      'We help ambitious brands dominate Amazon with data-driven PPC, SEO, DSP and Marketplace Growth Systems.',
    type: 'website',
    url: 'https://ascend.marketplace',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ascend Marketplace — Amazon Growth, Engineered.',
    description:
      'Scale your Amazon brand with ex-Amazon experts. PPC, SEO, DSP & Marketplace Growth Systems.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="antialiased bg-[#0A0A0B] text-white selection:bg-[#FF9900]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
