import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Enterprise Deployment Platform',
  description: 'Production-grade E-commerce deployment with CI/CD, monitoring, and security',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 min-h-screen">{children}</body>
    </html>
  );
}
