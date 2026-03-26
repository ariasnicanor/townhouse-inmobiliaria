import './globals.css';

export const metadata = {
  title: 'Townhouse | Desarrolladora Inmobiliaria de Lujo',
  description: 'Tu hogar, diseñado para trascender. Más de 15 años de trayectoria en proyectos premium en Las Condes.',
  keywords: 'inmobiliaria, desarrolladora, viviendas, departamentos, casas, Las Condes, Santiago',
  robots: 'index,follow',
  charset: 'utf-8',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        <title>{metadata.title}</title>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
