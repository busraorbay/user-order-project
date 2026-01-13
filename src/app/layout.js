import { Inter } from 'next/font/google';
import './globals.css';
import 'devextreme/dist/css/dx.light.css';
import Navbar from '@/components/Navbar';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'E-Commerce Project',
  description: 'E-Commerce Project',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}