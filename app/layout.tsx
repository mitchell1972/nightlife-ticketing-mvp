import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NightPulse — Nightlife Event Ticketing",
  description: "Discover and book tickets to the hottest clubs, concerts, festivals, and lounges near you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950 text-gray-100`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        {/* Footer */}
        <footer className="border-t border-white/10 bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <span className="text-xl font-bold gradient-text">NightPulse</span>
                <p className="text-gray-500 mt-3 text-sm max-w-md">
                  Your gateway to the best nightlife experiences. Discover events, secure tickets, and create unforgettable memories.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">Explore</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>Events</li>
                  <li>Venues</li>
                  <li>Artists</li>
                  <li>Cities</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">Support</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
              &copy; 2026 NightPulse. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
