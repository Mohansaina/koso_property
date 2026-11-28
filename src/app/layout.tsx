import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MKSO Properties | Work-Ready Serviced Accommodation in Manchester",
  description:
    "Quiet, fully furnished high-spec rooms and serviced apartments in Manchester for contractors, engineers, project workers, and corporate teams. R2R Guaranteed Rent & Property Investment.",
  keywords: [
    "Manchester contractor accommodation",
    "Serviced accommodation Manchester",
    "Kyle Shorey-Okoronkwo",
    "MKSO Properties",
    "KOSO Property",
    "Rent to Rent Manchester",
    "R2R guaranteed rent",
    "Salford Quays corporate housing",
    "Worker stays Manchester",
  ],
  authors: [{ name: "Kyle Shorey-Okoronkwo - MKSO Properties" }],
  openGraph: {
    title: "MKSO Properties | Work-Ready Accommodation in Manchester",
    description:
      "Short and long stays for contractors, engineers, and corporate guests. Bills included, weekly cleaning, superfast Wi-Fi, and van parking.",
    type: "website",
    locale: "en_GB",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#FDFBF7] text-[#1E2420] antialiased selection:bg-[#E2C4A2] selection:text-[#181B19]">
        {children}
      </body>
    </html>
  );
}
