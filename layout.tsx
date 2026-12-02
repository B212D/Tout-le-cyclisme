import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "TOUR 2027 · L'Encyclopédie du Peloton — 14SD006",
  description:
    "Les 22 équipes du Tour de France 2027, fiches coureurs, palmarès, Grands Tours, 5 Monuments, cols mythiques, maillots, comparateur, simulateur de podium et quiz. Conçu par 14SD006 Bruno.",
  authors: [{ name: "14SD006 Bruno — bruno312design@gmail.com" }],
};

export const viewport: Viewport = { themeColor: "#07080b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="pelote-stripes">
        <div className="relative z-10">
          <Nav />
          <main className="mx-auto w-full max-w-[1280px] px-4 pb-24 pt-6 sm:px-6">{children}</main>
          <footer className="relative z-10 border-t hair">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-10 text-[12px] text-ivoire/55 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[15px] text-or-2">14SD006 · TOUR 2027</p>
                <p>Conçu, dessiné et codé par Bruno — contact : bruno312design@gmail.com</p>
              </div>
              <p className="max-w-xl leading-relaxed">
                Données de référence saison 2026/2027 : registres UCI, listes d'engagement des organisations (ASO, RCS Sport,
                Unipublic), communiqués d'équipes et presse spécialisée. Palmarès arrêté à la fin de saison 2026. Les budgets sont des
                estimations. Logo et écussons : créations vectorielles originales aux couleurs officielles des structures.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
