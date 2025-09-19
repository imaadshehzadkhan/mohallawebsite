import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ModernFooter from "@/components/ModernFooter";
import ScrollToTop from "@/components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohalla Paatshala Foundation - Empowering Kids Through Education",
  description: "Mohalla Paatshala Foundation is a government registered NGO, empowering kids through education",
  keywords: ["education", "NGO", "foundation", "India", "children", "empowerment"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-white">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <Navbar />
        <main className="min-h-screen bg-white">
          {children}
        </main>
        <ModernFooter />
        <ScrollToTop />
      </body>
    </html>
  );
}
