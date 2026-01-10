import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "VATSIM Ops - Premium VATSIM Radar & Operations Platform",
  description: "Real-time VATSIM radar, intelligent notifications, and comprehensive pilot analytics. Built for serious sim pilots and controllers.",
  keywords: ["VATSIM", "flight simulator", "radar", "ATC", "aviation", "flight tracking"],
  authors: [{ name: "VATSIM Ops" }],
  openGraph: {
    title: "VATSIM Ops - Premium VATSIM Radar & Operations Platform",
    description: "Real-time VATSIM radar, intelligent notifications, and comprehensive pilot analytics.",
    type: "website",
  },
};

import { AuthProvider } from "@/components/auth/auth-provider";
import { AppShell } from "@/components/layout/app-shell";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased text-foreground selection:bg-primary selection:text-primary-foreground`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
