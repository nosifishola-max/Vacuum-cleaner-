import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER - Clean Your House Without Stress 😱',
  description: 'Smart 3-in-1 Robot that Sweeps, Mops & Vacuums Automatically. The perfect cleaning companion for busy Nigerians.',
  openGraph: {
    title: 'SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER - 3-in-1 Robot Vacuum',
    description: 'Clean Your House Without Stress! Order Now on WhatsApp.',
    images: ['https://picsum.photos/seed/sweep1/800/600'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER - Clean Your House Without Stress 😱',
    description: '3-in-1 Robot Cleaner: Sweep, Mop, Vacuum.',
    images: ['https://picsum.photos/seed/sweep1/800/600'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body className="antialiased overflow-x-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
