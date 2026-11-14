import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { MotionProvider } from '@/components/motion/MotionProvider';

export const metadata = {
  title: 'Crea — Marcas que dejan huella.',
  description:
    'Publicidad, tecnología y contenido para que tu marca conecte, crezca y venda.',
  icons: {
    icon: '/assets/logo-tile.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-theme="dark">
      <body>
        <MotionProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
