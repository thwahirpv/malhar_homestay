import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Malhar Homestay Wayanad | Kitchen, Campfire & Nature",
  description: "Your home beneath the clouds. Stay at Malhar Homestay in Wayanad with full kitchen access, campfire, and lush gardens. Perfect for families and groups.",
  keywords: ["homestay in wayanad", "wayanad homestay with kitchen", "campfire homestay wayanad", "family homestay wayanad", "muthanga homestay", "malhar homestay"],
  authors: [{ name: "Malhar Homestay" }],
  openGraph: {
    title: "Malhar Homestay Wayanad | Your Home Beneath the Clouds",
    description: "Experience the misty charm of Wayanad. Private kitchen, campfire, and nature immersion.",
    url: "https://malharhomestay.com",
    siteName: "Malhar Homestay",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=3270&auto=format&fit=crop", // Placeholder
        width: 1200,
        height: 630,
        alt: "Malhar Homestay Wayanad",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased overflow-x-hidden",
          outfit.variable,
          playfair.variable
        )}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
