import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ACQUISITION SYSTEM | Système d’acquisition et croissance B2B",
  description: "Nous aidons les entreprises ambitieuses à structurer leur positionnement, leur acquisition et leur conversion. Demandez votre diagnostic stratégique B2B.",
  applicationName: "ACQUISITION SYSTEM",
  icons: {
    icon: [{ url: "/brand-icon.svg", type: "image/svg+xml" }],
    shortcut: ["/brand-icon.svg"],
    apple: [{ url: "/brand-icon.svg", type: "image/svg+xml" }]
  },
  openGraph: {
    title: "ACQUISITION SYSTEM — Construisons votre croissance",
    description: "Stratégie, contenu, acquisition et conversion pour les entreprises ambitieuses.",
    type: "website",
    locale: "fr_MA",
    siteName: "ACQUISITION SYSTEM"
  },
  twitter: {
    card: "summary",
    title: "ACQUISITION SYSTEM — Croissance B2B",
    description: "Construisons votre système d’acquisition."
  }
};

export const viewport: Viewport = {
  themeColor: "#f6f8fc",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><SiteHeader />{children}</body></html>;
}
