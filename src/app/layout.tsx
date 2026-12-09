import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SoonNotice } from "@/components/soon";

/** One family for everything: weight, not a second typeface, carries the hierarchy. */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "e-kosi: Learn it. Earn from it.",
  description: "Video lessons from Rwanda's best teachers. One monthly price. Real feedback on every project you make.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full">
        {children}
        <SoonNotice />
      </body>
    </html>
  );
}
