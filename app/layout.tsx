import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Laolou Ravon Laforest | Portfolio",
  description: "Portfolio de Laolou Ravon Laforest, étudiant en informatique à Epitech Lyon",
  metadataBase: new URL("https://portfolio-laolou.vercel.app"),
  openGraph: {
    title: "Laolou Ravon Laforest | Portfolio",
    description: "Portfolio de Laolou Ravon Laforest, étudiant en informatique à Epitech Lyon",
    url: "https://portfolio-laolou.vercel.app/",
    siteName: "Portfolio Laolou Ravon Laforest",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
