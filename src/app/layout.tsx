import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import Providers from "@/components/Providers";
import RouteCoordinatorProvider from "@/components/RouteCoordinator";
import { HomeNav, HomeFooter } from "@/components/porcelain/HomeNav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Home appliance repair | Limra Electronics",
    template: "%s | Limra Electronics",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <RouteCoordinatorProvider>
          <Providers>
            <HomeNav />
            <div className="relative isolation">{children}</div>
            <HomeFooter />
          </Providers>
        </RouteCoordinatorProvider>
      </body>
    </html>
  );
}
