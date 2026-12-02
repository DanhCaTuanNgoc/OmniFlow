import React from 'react';
import type { Metadata } from 'next';
import { Web3Provider } from '@/components/providers/Web3Provider';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'OmniFlow | Cross-Chain Automation',
  description:
    'Design and manage cross-chain automations with OmniFlow and Reactive Omni.',
  icons: {
    icon: { url: '/assets/logo/icon.png', type: 'image/png', sizes: '64x64' },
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://db.onlinewebfonts.com/c/8cb707a9b8a73f8a7403336b861c3074?family=BubbledotICG-FinePos"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-violet-500/30 selection:text-white">
        <Web3Provider>{children}</Web3Provider>
      </body>
    </html>
  );
}
