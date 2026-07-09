import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Photobox - Virtual Photo Booth',
  description: 'Real-time collaborative photobox with neobrutalism design',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0A0E27" />
      </head>
      <body className="bg-dark-bg text-white overflow-x-hidden">
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
