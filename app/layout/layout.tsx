/*
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';


import { AuthProvider } from '@/providers/authprovider/page';
import Navbar from '@/_components/navbar.component';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'My App',
  description: 'Todos app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Navbar />
          <main className="p-4">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}*/

