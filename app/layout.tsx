import "./globals.css";
import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cormorant_Garamond, Inter } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
export const metadata: Metadata = {
  title: "The House of Legacy Alchemy™",
  description: "A cared-for House of remembrance, return and lived truth.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${inter.className}`}>
        <div className="grain" />
        <div className="progress" id="scroll-progress" />
        <MotionShell />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
