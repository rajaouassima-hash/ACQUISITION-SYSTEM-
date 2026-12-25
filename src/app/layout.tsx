import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "DIGILAK — Réservez votre diagnostic d’acquisition B2B",
  description: "Échange stratégique gratuit de 30 minutes pour les entreprises au Maroc. Clarifiez votre positionnement, votre acquisition et vos prochaines actions avec DIGILAK.",
  openGraph: {
    title: "DIGILAK — Construisons votre croissance",
    description: "Réservez votre diagnostic stratégique gratuit de 30 minutes.",
    type: "website",
    locale: "fr_MA",
    siteName: "DIGILAK"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><SiteHeader />{children}</body></html>;
}
