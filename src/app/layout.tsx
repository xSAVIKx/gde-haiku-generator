import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'GDE Haiku Generator',
  description: 'Generate haikus on GDE, GDG, DevFest, and Google themes.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
      </head>
      <body className={cn('antialiased h-full')}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
