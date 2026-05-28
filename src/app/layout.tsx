import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/infrastructure/config/di-container';
import BootstrapClient from '@/presentation/components/BootstrapClient';
import './globals.css';

export const metadata: Metadata = {
  title: 'Database Backup Scheduler',
  description:
    'A centralized solution for scheduling and managing automated database backups across multiple engines and storage destinations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
