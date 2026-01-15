import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lanzamiento Producto Digital",
  description:
    "Plan interactivo para lanzar un producto digital rentable con descargas en Excel y Numbers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
