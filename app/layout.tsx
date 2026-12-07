import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TermoFrío 3D — Simulador Térmico de Refrigeración',
  description:
    'Aplicación web educativa 3D interactiva para diseñar y simular equipos de refrigeración mediante volúmenes finitos.',
  openGraph: {
    title: 'TermoFrío 3D — Simulador Térmico de Refrigeración',
    description:
      'Aplicación web educativa 3D interactiva para diseñar y simular equipos de refrigeración mediante volúmenes finitos.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TermoFrío 3D — Simulador Térmico de Refrigeración',
    description:
      'Aplicación web educativa 3D interactiva para diseñar y simular equipos de refrigeración mediante volúmenes finitos.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body className="m-0 p-0 overflow-hidden bg-slate-950" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
