import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/Component/Shared/Navbar/Navbar";
import Footer from "./Component/Shared/Footer/Footer";
import AuthProvider from "@/Context/AuthProvider";
import { Toaster } from "react-hot-toast";
const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "FARE",
  description: "",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ position: "relative" }} className={inter.className}>
        <Toaster position="top-center" />
        <AuthProvider>
          <Navbar></Navbar>
        </AuthProvider>
        {children}
        <Footer></Footer>
      </body>
    </html>
  );
}