import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AuthentiVid AI - Create Verified, Engaging Videos',
  description: 'A decentralized platform for creators to generate AI-powered videos, ensure content authenticity with DID, and monetize securely.',
  keywords: ['AI video', 'DID', 'NFT', 'Base', 'Farcaster', 'Web3'],
  authors: [{ name: 'AuthentiVid AI Team' }],
  openGraph: {
    title: 'AuthentiVid AI',
    description: 'Create Verified, Engaging Videos Effortlessly',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            <div className="min-h-screen bg-bg">
              {children}
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
