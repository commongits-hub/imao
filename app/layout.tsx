import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  icons: { icon: '/favicon.svg' },
  metadataBase: new URL('https://imao-dog.adam-kim491824.chatgpt.site'),
  title: 'IMAO | In My Alpha Opinion',
  description: 'he knows. but he is just dog.',
  openGraph: {
    title: 'IMAO | In My Alpha Opinion',
    description: 'he knows. but he is just dog.',
    images: ['/imao-dog.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IMAO | In My Alpha Opinion',
    description: 'he knows. but he is just dog.',
    images: ['/imao-dog.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
