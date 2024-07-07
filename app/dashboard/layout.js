"use client"
import ClientNavBar from "@/app/Component/HotelPages/DashBoard/ClientNavBar/ClientNavBar";
import { useState } from "react";
import Cookies from 'js-cookie';
import { usePathname, useRouter} from "next/navigation";
import AuthProvider from "@/Context/AuthProvider";

export default function BookingLayout ({ children }) {
  const [token, setToken] = useState(Cookies.get('token'))
  const router = useRouter()
  const pathname = usePathname();
  // console.log("my route:", pathname)
  if (!token) {
    if (typeof window !== 'undefined') {
    localStorage.setItem("pre_route", pathname);
    router.push("/login")
    }
  }
  return (
    <div className="pt-20">
      <div className="main_container">
        <div className="grid md:grid-cols-10 grid-cols-1 md:gap-5">
          <div className="col-span-2 hidden md:block">
            <ClientNavBar></ClientNavBar>
            {/* <AuthProvider>
            </AuthProvider> */}
          </div>
          <div className="col-span-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
