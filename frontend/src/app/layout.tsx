import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub OAuth - Next.js + Strapi",
  description: "Autenticación social con GitHub usando Next.js y Strapi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
