import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../styles/global.css';
import '../styles/layout.css';

export const metadata: Metadata = {
  title: 'Dani Tessema — Software Engineering Student',
  description:
    'Dani Tessema is a software engineering student passionate about building useful digital products.',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
