import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Pixxels Design System',
  description:
    'Same tokens. Same components. A design system that is the same in Figma and in code.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
