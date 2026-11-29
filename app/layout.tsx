import "./globals.css";
import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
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
      <body>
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
