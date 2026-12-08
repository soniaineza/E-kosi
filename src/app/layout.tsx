import type { Metadata } from "next";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "e-kosi: Learn it. Earn from it.",
  description: "Video lessons from Rwanda's best teachers. One monthly price. Real feedback on every project you make.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
