import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Background3D from "@/components/Background3D";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amgad Elmogy | Data Analyst & AI",
  description: "Professional portfolio of Amgad Elmogy, a Data Analyst and AI Enthusiast specializing in Machine Learning, Deep Learning, and Python.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col relative antialiased`}
      >
        <Providers>
          <Preloader />
          <CustomCursor />
          <Background3D />
          <div className="fixed inset-0 z-[-1] bg-grid pointer-events-none" />
          <Navbar />
          <main className="flex-grow z-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
