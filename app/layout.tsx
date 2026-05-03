import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vishakha Ahirwar — Full-Stack Developer',
  description:
    'Full-stack developer specializing in MERN, React, blockchain, and modern web technologies. Building responsive, dynamic, and user-friendly web experiences.',
  keywords: [
    'Vishakha Ahirwar',
    'Full Stack Developer',
    'MERN Stack',
    'React Developer',
    'Frontend Developer',
    'Blockchain Developer',
    'Next.js',
    'Web Developer India',
  ],
  authors: [{ name: 'Vishakha Ahirwar' }],
  openGraph: {
    title: 'Vishakha Ahirwar — Full-Stack Developer',
    description:
      'MERN stack · React · Blockchain · Building polished, responsive web experiences.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-text font-body antialiased">
        {children}
      </body>
    </html>
  );
}
