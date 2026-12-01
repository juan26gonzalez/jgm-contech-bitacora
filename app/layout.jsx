import './globals.css';
import Providers from '../components/Providers';

export const metadata = {
  title: 'JGM ConTech | Bitácora de Campo',
  description: 'Control de Obra, Calidad NSR-10 y Captura en Campo ISO 19650 • Conectado a Supabase y BIM 4D/5D',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icon.svg?v=3', type: 'image/svg+xml' },
      { url: '/favicon.png?v=3', sizes: '64x64', type: 'image/png' },
      { url: '/icon-192.png?v=3', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png?v=3', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.png?v=3', type: 'image/png' }],
    apple: [
      { url: '/apple-touch-icon.png?v=3', sizes: '180x180', type: 'image/png' },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'JGM Bitácora',
  },
};

export const viewport = {
  themeColor: '#0B1F3A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col justify-between">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
