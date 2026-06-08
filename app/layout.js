import "./globals.css";

export const metadata = {
  title: "Voyentra · Plataforma B2B para Agencias de Viajes",
  description:
    "Suite comercial omnicanal: CRM, cotizador turístico, propuestas, ofertas y analítica para agencias de viajes premium.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
