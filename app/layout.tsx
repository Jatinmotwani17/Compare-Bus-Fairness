import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FairBus - Stop Overpaying for Bus Tickets",
  description: "Compare prices across 50+ carriers and find the fairest deals in seconds. Transparency in every mile.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 max-w-7xl">
            <div className="flex justify-between items-center">
              <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
                <svg className="w-6 h-6 text-purple-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
                </svg>
                <span className="text-xl font-bold text-gray-900">FairBus</span>
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900 transition">
                  About
                </Link>
                <Link href="#help" className="text-sm text-gray-600 hover:text-gray-900 transition">
                  Help
                </Link>
                <Link href="#login" className="text-sm text-gray-600 hover:text-gray-900 transition">
                  Login
                </Link>
                <Link href="#signup" className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition font-medium">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
        <footer className="bg-gray-900 text-gray-400 py-12 mt-20">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-6 h-6 text-purple-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
                  </svg>
                  <span className="text-lg font-bold text-white">FairBus</span>
                </div>
                <p className="text-sm">Your go-to platform for price transparency and fairness analysis.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">PRODUCT</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#compare" className="hover:text-white transition">Compare Prices</Link></li>
                  <li><Link href="#fairness" className="hover:text-white transition">Fairness Scores</Link></li>
                  <li><Link href="#mobile" className="hover:text-white transition">Mobile App</Link></li>
                  <li><Link href="#pricing" className="hover:text-white transition">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">COMPANY</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                  <li><Link href="#careers" className="hover:text-white transition">Careers</Link></li>
                  <li><Link href="#data" className="hover:text-white transition">Data Sources</Link></li>
                  <li><Link href="#privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                  <li><Link href="#terms" className="hover:text-white transition">Terms of Service</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">CONNECT</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#twitter" className="hover:text-white transition">Twitter</Link></li>
                  <li><Link href="#linkedin" className="hover:text-white transition">LinkedIn</Link></li>
                  <li><Link href="#support" className="hover:text-white transition">Support Center</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-sm">
              <p>© 2024 FairBus Platform, Inc. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
