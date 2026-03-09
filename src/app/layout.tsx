import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { StudyProvider } from "@/lib/context";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "StudyAI | Plan Smarter. Study Better.",
  description: "An AI-powered study planner to organize subjects, generate schedules, and track progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased text-foreground bg-background selection:bg-primary/30 selection:text-primary`}>
        <StudyProvider>
          {children}
        </StudyProvider>
      </body>
    </html>
  );
}
