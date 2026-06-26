import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ScrollManager from "@/components/ScrollManager";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const metadata: Metadata = {
  title: "Infinity Import Export | Global Freight & Logistics Solutions",
  description: "Infinity Import Export delivers high-quality global freight forwarding, customs clearance, and supply chain logistics services across Australia and worldwide.",
  keywords: "Import Export Australia, Freight Forwarding, Customs Brokerage, International Logistics, Supply Chain Solutions, Infinity Import Export",
  icons: {
    icon: "/logo/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(inter.variable, outfit.variable, "font-inter antialiased")}>
        <ScrollManager>
          {children}
        </ScrollManager>
      </body>
    </html>
  );
}
