import type { Metadata } from 'next';
import { DM_Sans, Nunito } from 'next/font/google';
import '@/shared/styles/tokens.css';
import '@/shared/styles/globals.css';
import { Header } from '@/shared/ui/Header/Header';
import { PageContainer } from '@/shared/ui/PageContainer/PageContainer';

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Dulces Pétalos',
    template: '%s | Dulces Pétalos',
  },
  description: 'Catálogo de flores y plantas de la floristería Dulces Pétalos.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" className={`${nunito.variable} ${dmSans.variable}`}>
      <body>
        <Header />
        <PageContainer>{children}</PageContainer>
      </body>
    </html>
  );
}
