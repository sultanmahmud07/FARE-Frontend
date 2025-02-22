import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/Component/Shared/Navbar/Navbar";
import Footer from "./Component/Shared/Footer/Footer";
import AuthProvider from "@/Context/AuthProvider";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "@/Context/ThemProvider";
import { GoogleTagManager } from '@next/third-parties/google'
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Best Online Hotel Booking in Bangladesh | FARE",
  description: "Book hotels online with Fare, Bangladesh's trusted hotel booking platform. Explore the best deals on accommodations in Dhaka, Cox Bazar, Sylhet, and more.",
  siteName: 'FARE',
  url: 'https://www.fare.com.bd',
  keywords: ['Best hotel in Dhaka', "Best hotel in Cox's Bazar",],
  metadataBase: new URL(`https://www.fare.com.bd`),
  alternates: {
    canonical: "./"
  },
  verification: {
    google: 'PyqZAugDpcwa2zRbm-EYZU_ZMeJctcAulp89YebJHss' // Paste the code from Google Search Console [1, 4, 19]
  },

};


export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Online travel agency',
    name: "FARE",
    image: "https://www.fare.com.bd/assets/logo/logo.png",
    description: "Book hotels online with Fare, Bangladesh's trusted hotel booking platform. Explore the best deals on accommodations in Dhaka, Cox Bazar, Sylhet, and more.",
  }
  return (
    <html lang="en">
      <GoogleTagManager gtmId="G-GTPF730R5W" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <body style={{ position: "relative" }} className={inter.className}>
        <Toaster position="top-center" />
        <ThemeProvider>
          <AuthProvider>
            <Navbar></Navbar>
            {children}
            <Footer></Footer>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}