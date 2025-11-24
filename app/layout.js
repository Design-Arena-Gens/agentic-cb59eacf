import './globals.css';

export const metadata = {
  title: 'Ecosistema XFI',
  description:
    'Ecosistema de existencia consciente expandida con realidades anidadas y econom?a tokenizada.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

