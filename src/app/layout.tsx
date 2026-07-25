import type { Metadata } from "next";
import { Poppins, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DevBhoomi Travels — Char Dham Yatra & Uttarakhand Tourism",
    template: "%s | DevBhoomi Travels",
  },
  description:
    "Book Char Dham Yatra, pilgrimage tours, cab services, hotels and AI-planned itineraries across Uttarakhand — Kedarnath, Badrinath, Gangotri, Yamunotri, Rishikesh & more.",
  keywords: [
    "Char Dham Yatra",
    "Uttarakhand Tourism",
    "Kedarnath",
    "Badrinath",
    "Rishikesh",
    "Cab Booking Uttarakhand",
  ],
  openGraph: {
    title: "DevBhoomi Travels — Char Dham Yatra & Uttarakhand Tourism",
    description:
      "Explore the divine beauty of Uttarakhand — pilgrimage tours, cabs, hotels and AI-planned journeys.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${outfit.variable} font-body antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="min-h-screen pt-[4.5rem]">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
