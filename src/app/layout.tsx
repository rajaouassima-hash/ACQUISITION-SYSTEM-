import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "DIGILAK — Construisons votre croissance",
  description: "Réservez votre diagnostic stratégique gratuit de 30 minutes avec DIGILAK. Stratégie, création et acquisition au Maroc.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><SiteHeader />{children}</body></html>;
}
