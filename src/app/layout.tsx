import type React from 'react';
import type { Metadata } from 'next';
import { Libre_Caslon_Text } from 'next/font/google';
import './globals.css';
import Layout from '@/layout/layout';


const libreCaslon = Libre_Caslon_Text({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-logo',
  display: 'swap',
  fallback: ['serif'],
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: 'Quizy – Onlayn Testlar va Savol-Javob Platformasi',
    template: '%s | Quizy',
    absolute: 'Quizy – O‘zbek tilidagi onlayn quiz platforma',
  },
  description:
    'Quizy – o‘quvchilar va talabalar uchun yaratilgan onlayn test va savol-javob platformasi. Bilimingizni sinang, yangi narsalarni o‘rganing va natijalarni darhol oling.',
  keywords: [
    'Quizy',
    'onlayn test',
    'savol javob',
    'quiz uz',
    'test ishlash',
    'o‘quv platforma',
    'imtihon tayyorlov',
    'bilim sinov',
    'free quiz',
    'online test Uzbekistan',
  ],
  authors: [{ name: 'Quizy jamoasi' }],
  openGraph: {
    title: 'Quizy – Onlayn Testlar va Savol-Javob Platformasi',
    description: 'Quizy – bilimlaringizni sinash uchun eng qulay onlayn test platformasi.',
    url: 'https://quizy.uz',
    siteName: 'Quizy',
    locale: 'uz_UZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quizy – Onlayn Testlar va Savol-Javob Platformasi',
    description: 'Quizy bilan bilimlaringizni tekshiring va rivojlantiring!',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={`${libreCaslon.variable}`} style={{ fontFamily: 'Arial' }}>
        {/* <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange> */}
          <Layout>{children}</Layout>
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
