import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./components/ui/buttons.css";

const getai = localFont({
  src: "./fonts/DTGetaiGroteskDisplay-Black.ttf",
  weight: "900",
  style: "normal",
  variable: "--font-getai",
  display: "swap",
});

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saifulloh Rahman | Portfolio",
  description: "Product Design Portfolio 2027 — Saifulloh Rahman",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${getai.variable} ${poppins.variable}`}>
      <body className="bg-[#0e0e0e] font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
