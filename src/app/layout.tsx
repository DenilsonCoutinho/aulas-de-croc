import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/nunito";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aulasdecroche.vercel.app"),
  title: "Aulas de Crochê",
  description: "Aulas de crochê organizadas do zero às peças que vendem.",
  appleWebApp: { capable: true, title: "Crochê", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6efe4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
