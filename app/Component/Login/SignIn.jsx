"use client"
import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import { MdOutlineMailOutline } from "react-icons/md";
import logo from "@@/assets/logo/logo.png"
import axios from "axios";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { BASEURL } from "@/Constant";
import Cookies from 'js-cookie';
import { AuthContext } from "@/Context/AuthProvider";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";

const SignIn = () => {
  const [token, setToken] = useState(Cookies.get('token'))
  const [preRoute, setPreRoute] = useState(
    () => {
      if (typeof window !== 'undefined') {
        const userIdFromLocalStorage = localStorage.getItem('pre_route');
        return userIdFromLocalStorage
      }
    }
  );
  const { UserProfileData } = useContext(AuthContext)
  const router = useRouter();
  if (token) {
    router.push(preRoute ? `${preRoute}` : "/")
  }
  const [detailsButtonDisabled, setDetailsButtonDisabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSignIn = async (data) => {
    setDetailsButtonDisabled(true);
    setIsLoading(true);
    const signData = {
      email: data.email,
      password: data.password,
    };
    try {
      const response = await axios.post(`${BASEURL}/auth/login`, signData);
      console.log(response?.data?.data)
      let userId = response?.data?.data?.userInfo?._id;
      const name = response?.data?.data?.userInfo?.name;
      const token = response?.data?.data?.accessToken;
      if (response?.data?.data?.accessToken) {
        setMsg(null);
        if (typeof window !== 'undefined') {
          localStorage.setItem("user_id", userId);
          localStorage.setItem("user_name", name);
          localStorage.setItem("token", token);
        }
        // Set a cookie
        Cookies.set('token', token, { expires: 7 }); // expires in 7 days
        if (preRoute) {
          router.push(preRoute);
        } else {

          router.push("/dashboard");
        }

        if (typeof window !== 'undefined') {
          localStorage.removeItem("pre_route");
        }
        // page reload 
        // window.location.reload()
        UserProfileData()
      }
    } catch (error) {
      console.log(error?.response?.data)
      setMsg(error?.response?.data?.message);
      if (error?.response?.data) {
        error?.response?.data?.errorMessages?.map(msg => window.alert(msg?.message))
      } else {

        window.alert(error?.response?.data?.message)
      }
      setIsLoading(false);
      setDetailsButtonDisabled(false);
    }
  };


  // useEffect(() => {
  //   const handleRouteChange = () => {
  //     // Enable the button after the routing is complete
  //     setDetailsButtonDisabled(false);
  //   };

  //   router.events.on("routeChangeComplete", handleRouteChange);

  //   // Cleanup the event listener when the component unmounts
  //   return () => {
  //     router.events.off("routeChangeComplete", handleRouteChange);
  //   };
  // }, [router.events]);
  // console.log(preRoute)
  return (
    <>
      <div className="h-screen flex justify-center items-center">
        <div className="card flex-shrink-0 w-full max-w-md shadow-2xl bg-white text-gray-600">
          <div className="card-body">
            {isLoading ? (
              <div className="loader-line new-absulet"></div>
            ) : (
              <div className="h-[3px]"></div>
            )}
            <div>
              <div className="img border-b flex items-center justify-center pb-3 border-gray-200">
                <Image
                  src={logo}
                  alt="logo"
                  width={200}
                  height={100}
                  className="w-1/3 md:rounded-b-md"
                />
              </div>
              <h3 className="text-xl my-2 font-bold text-[#1A1B1A] ">
                Sign In
              </h3>
            </div>

            <form onSubmit={handleSubmit(handleSignIn)}>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Email</span>
                </label>
                <div className="relative w-full">
                  <input
                    placeholder="Enter your email"
                    type="email"
                    {...register("email", { required: true })}
                    className="input bg-[#d8e7ff7d] rounded w-full input-bordered shadow"
                  />
                  <span className=" absolute text-xl right-4 top-4 ">
                    <MdOutlineMailOutline />
                  </span>
                </div>
                {errors.email && (
                  <span className="text-red-700">
                    Please provited your email
                  </span>
                )}
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Password</span>
                </label>
                <div className="relative">
                  <input
                    placeholder="Enter your password"
                    className="input bg-[#d8e7ff7d] rounded input-bordered shadow w-full"
                    type={showPassword ? "text" : "password"}
                    {...register("password", { required: true })}
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="focus:outline-none absolute text-xl right-4 top-4 "
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible />
                    ) : (
                      <AiOutlineEye />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-red-700">
                    {errors.password.message}
                  </span>
                )}
                <label className="label">
                  <span className="label-text font-semibold text-red-700">
                    {error}
                  </span>
                </label>
              </div>
              <span className="py-1 text-center text-red-400">{msg}</span>
              <div className="form-control mt-4">
                <input
                  type="submit"
                  className="btn border-none bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2] transition text-white"
                  value="Sign In"
                  disabled={detailsButtonDisabled}
                />
              </div>
            </form>
            <div>
              <div className="text-center p-1 text-sm">
                <span>Dose not have an Account?</span>{" "}
                <span>
                  <Link href="/signup" className="text-[#346FB7] font-semibold">
                    Sign Up
                  </Link>
                </span>
              </div>
              <div className="google_button flex items-center justify-center mt-2">
                <button type="button" className="flex bg-blue-50 text-lg hover:bg-blue-100 p-1 px-4 rounded-full text-[#757575] items-center gap-3 justify-center">
                  <span className="text-xl"><FcGoogle /></span>
                  <span>Sign in with Google</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
