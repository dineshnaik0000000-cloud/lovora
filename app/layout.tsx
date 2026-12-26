import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LOVORA — Every Love Has a Universe',
  description: 'Create a magical 3D love museum from your favourite memories with LOVORA.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
