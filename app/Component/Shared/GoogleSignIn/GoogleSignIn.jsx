"use client"
import { FcGoogle } from "react-icons/fc";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useState } from "react";
import { BASEURL } from "@/Constant";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import Cookies from 'js-cookie';
import { useRouter, usePathname } from "next/navigation";
import auth from "@/firebase.config";
import { toast } from "react-hot-toast";

const GoogleSignIn = () => {
  const [preRoute, setPreRoute] = useState(
    () => {
      if (typeof window !== 'undefined') {
        const userIdFromLocalStorage = localStorage.getItem('pre_route');
        return userIdFromLocalStorage
      }
    }
  );
  const [userInfo, setUserInfo] = useState("")
  const provider = new GoogleAuthProvider();
  const router = useRouter();

  // const handleGoogleSignIn = async () => {
  //     signInWithPopup(auth, provider)
  //         .then((result) => {
  //             console.log(result, 'gppgle result..')
  //             if (result?._tokenResponse) {
  //                 setUserInfo(result?._tokenResponse)
  //             }
  //         })
  //     try {
  //         // console.log(userInfo)
  //         const data = {
  //             name: userInfo?.displayName,
  //             email: userInfo?.email,
  //             emailVerified: userInfo?.emailVerified,
  //         }
  //         const response = await axios.post(`${BASEURL}/auth/social-login`, data,
  //             {
  //                 headers: {
  //                     Accept: 'application/json',
  //                     'Content-Type': 'application/json',
  //                     Authorization: localStorage.getItem("token")
  //                 }
  //             }
  //         );
  //         // console.log(response?.data,'social response');
  //         const decodedToken = jwtDecode(response?.data?.data?.accessToken);

  //         // console.log(decodedToken, 'decodedToken')
  //         if (response?.data?.success) {
  //             console.log(decodedToken)

  //             if (typeof window !== 'undefined') {
  //                 localStorage.setItem("user_id", decodedToken?._id);
  //                 localStorage.setItem("token", response?.data?.data?.accessToken);
  //             }
  //         }
  //         Cookies.set('token', response?.data?.data?.accessToken, { expires: 7 }); // expires in 7 days
  //         if (preRoute) {
  //             router.push(preRoute);
  //         } else {

  //             router.push("/dashboard");
  //         }

  //         if (typeof window !== 'undefined') {
  //             localStorage.removeItem("pre_route");
  //         }
  //     } catch (error) {
  //         console.error('Google:', error);
  //     }
  // };
  const handleGoogleSignIn = async () => {
    signInWithPopup(auth, provider).then(async (result) => {
      console.log(result)
      const user = result?.user;
      try {
        if (user) {
          const data = {
            name: user?.displayName,
            email: user?.email,
            emailVerified: user?.emailVerified,
          };
          const response = await axios.post(
            `${BASEURL}/auth/social-login`,
            data,
            {
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: localStorage.getItem("token"),
              },
            }
          );
          const accessToken = response?.data?.data?.accessToken;
          const message = response?.data?.message;
          const success = response?.data?.success;
          const decodedToken = jwtDecode(accessToken);
          if (success) {
            toast.success(message);
            if (typeof window !== "undefined") {
              localStorage.setItem("user_id", decodedToken?._id);
              localStorage.setItem("token", response?.data?.data?.accessToken);
            }
          }
          Cookies.set("token", response?.data?.data?.accessToken, { expires: 7 });
          if (preRoute) {
            router.push(preRoute);
          } else {
            router.push("/dashboard");
          }
          if (typeof window !== "undefined") {
            localStorage.removeItem("pre_route");
          }
        }
      } catch (error) {
        console.log(error)
        if (error?.response?.data?.errorMessages) {
          error.response?.data?.errorMessages.map(msg => toast.error(msg?.message))
        } else {

          toast.error(error?.response?.data?.message)
        }
      }
    });
  };
  //   console.log(userInfo)
  return (
    <div className="google_button flex items-center justify-center mt-2">
      <button onClick={handleGoogleSignIn} type="button" className="flex bg-blue-50 text-lg hover:bg-blue-100 p-1 px-4 rounded-full text-[#757575] items-center gap-3 justify-center">
        <span className="text-xl"><FcGoogle /></span>
        <span>Sign in with Google</span>
      </button>
    </div>
  )
}

export default GoogleSignIn