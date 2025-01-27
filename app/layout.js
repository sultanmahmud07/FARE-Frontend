import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/Component/Shared/Navbar/Navbar";
import Footer from "./Component/Shared/Footer/Footer";
import AuthProvider from "@/Context/AuthProvider";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "@/Context/ThemProvider";
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Best Online Hotel Booking in Bangladesh | Fare.com.bd",
  description: "Book hotels online with Fare, Bangladesh's trusted hotel booking platform. Explore the best deals on accommodations in Dhaka, Cox Bazar, Sylhet, and more.",
  verification: {
    google: 'PyqZAugDpcwa2zRbm-EYZU_ZMeJctcAulp89YebJHss' // Paste the code from Google Search Console [1, 4, 19]
  }
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <head>
        <meta name="google-site-verification" content="PyqZAugDpcwa2zRbm-EYZU_ZMeJctcAulp89YebJHss" />
      </head> */}
      <GoogleTagManager gtmId="G-GTPF730R5W" />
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
      {/* <GoogleAnalytics gaId="G-XYZ" /> */}
    </html>
  );
}