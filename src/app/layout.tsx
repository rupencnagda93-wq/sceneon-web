import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'SceneOn — Make It Out of the Group Chat',
  description:
    'India-first zero-custody group savings & event planner for friends. Save together for trips, weekend treks, movies, and secret birthday/wedding gifts via direct UPI.',
  openGraph: {
    title: 'SceneOn — Make It Out of the Group Chat',
    description:
      'Small weekly ₹ milestones, upfront dropout pacts, receipt-backed ledgers, and Secret Gift Mode. 100% direct UPI.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased selection:bg-lime-400 selection:text-zinc-950 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
