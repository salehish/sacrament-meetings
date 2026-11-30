import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description:
    "Plan, organize, and share sacrament meeting programs for your ward.",
  applicationName: "Sacrament Meeting Planner",
  openGraph: {
    type: "website",
    title: "Sacrament Meeting Planner",
    description:
      "Plan, organize, and share sacrament meeting programs for your ward.",
    siteName: "Sacrament Meeting Planner",
    images: [
      {
        url: "/meeting-hero.svg",
        width: 720,
        height: 520,
        alt: "Sacrament Meeting Planner meetinghouse illustration",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
