import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/archivo';
import '@fontsource-variable/dm-sans';
import './globals.css';

import CartProvider from '@/components/Cart';
import Floating from '@/components/Floating';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Motion from '@/components/Motion';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { default: `SWAY Design House | Contemporary Design House Rooted in Indian Craft`, template: `%s | ${site.name}`},
  description: 'Jackets in hand-printed, tie-dyed and hand-stitched cloth.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' }, // Update '/icon.svg' if your file has a different name
    ],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
        <CartProvider><Header />{children}<Footer /><Floating /></CartProvider>
      <Motion />
    </body></html>
  );
}
