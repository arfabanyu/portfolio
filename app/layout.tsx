import type { Metadata } from 'next';
import { ReactLenis } from 'lenis/react';
import { IBM_Plex_Sans, Instrument_Serif, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import 'lenis/dist/lenis.css';
import { cn } from '@/lib/utils';

const fontBody = IBM_Plex_Sans({
  variable: '--font-ibm-plex-sans',
  weight: '300',
  subsets: ['latin'],
});

const fontAccent = Instrument_Serif({
  variable: '--font-instrument-serif',
  weight: '400',
});

const fontDisplay = Bricolage_Grotesque({
  variable: '--font-bricolage-grotesque',
  weight: '800',
  subsets: ['latin'],
});

// todo: revisi title dan desc
export const metadata: Metadata = {
  title: 'Arfa Banyu Santoro',
  description: 'Portfolio',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={cn(
        'h-full',
        'antialiased',
        fontBody.variable,
        fontAccent.variable,
        fontDisplay.variable,
        // 'font-sans',
        'dark',
      )}
    >
      <ReactLenis root>
        <body className='min-h-full flex flex-col'>{children}</body>
      </ReactLenis>
    </html>
  );
}
