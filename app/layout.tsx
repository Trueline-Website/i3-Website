import type { Metadata } from "next";
import { Marcellus, Poppins } from "next/font/google";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "i3 Group | Sky Homes — Endless Dive",
  description:
    "An endless dive through one ring of photographs for i3 Group luxury residences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${marcellus.variable} ${poppins.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-[#0d1420] text-white font-sans antialiased overflow-hidden select-none"
      >
        {children}
      </body>
    </html>
  );
}
