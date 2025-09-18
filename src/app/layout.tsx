import type { Metadata } from 'next';
import { AppLayout } from '@/components/AppLayout';
import { Toaster } from "@/components/ui/toaster"
import { AppProvider } from '@/context/AppContext';
import './globals.css';
import { AlertsWidget } from '@/components/AlertsWidget';

export const metadata: Metadata = {
  title: 'Kerala Voyager',
  description: 'Your travel companion for exploring Kerala.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppProvider>
          <AppLayout>
            {children}
          </AppLayout>
          <Toaster />
          <AlertsWidget />
        </AppProvider>
      </body>
    </html>
  );
}
