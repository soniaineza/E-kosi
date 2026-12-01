import type { Metadata } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/orbitron/800.css";
import "@fontsource/orbitron/900.css";
import "@fontsource/oswald/700.css";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { DemoMenu } from "@/components/nav";

export const metadata: Metadata = {
  title: "e-kosi · Learn it. Earn from it.",
  description: "Video lessons from Rwanda's best teachers. One monthly price. Real feedback on every project you make.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <LangProvider>
          {children}
          <DemoMenu />
        </LangProvider>
      </body>
    </html>
  );
}
