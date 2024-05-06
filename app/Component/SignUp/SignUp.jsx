
"use client"
import React, { useState, useEffect } from "react";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";
// import axios from "axios";
import Link from "next/link";
import { BASEURL } from "@/Constant";
import Cookies from 'js-cookie';
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import logo from "@@/assets/logo/logo.png"
import axios from "axios";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import GoogleSignIn from "../Shared/GoogleSignIn/GoogleSignIn";
import toast from "react-hot-toast";

const SignUp = () => {
  const [token, setToken] = useState(Cookies.get('token'))
  const router = useRouter()
  const [preRoute, setPreRoute] = useState(
    () => {
      if (typeof window !== 'undefined') {
        const userIdFromLocalStorage = localStorage.getItem('pre_route');
        return userIdFromLocalStorage
      }
    }
  );
  if (token) {
    router.push(preRoute ? `${preRoute}` : "/")
  }
  const [detailsButtonDisabled, setDetailsButtonDisabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pError, setPError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [msg, setMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSigiUp = async (data) => {
    setDetailsButtonDisabled(true);
    setIsLoading(true);
    const registerData = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
    };
    console.log(registerData)
    if (data.phone.length == 11) {
      try {
        const response = await axios.post(
          `${BASEURL}/user/register`,
          registerData
        );
        console.log(response.data.data);
        const email = response?.data?.data?.newUser?.email;

        if (email) {
          setMsg(null);
          localStorage.setItem("email", email);
          router.push("/email-verify");
          localStorage.removeItem("pre_route");
        }
        // const id = response?.data?.data?.newUser?._id;
        // const name = response?.data?.data?.newUser?.name;
        // const token = response?.data?.data?.accessToken;

        // if (response?.data?.data?.accessToken) {
        //   setMsg(null);
        //   localStorage.setItem("user_id", id);
        //   localStorage.setItem("user_name", name);
        //   localStorage.setItem("token", token);
        //   localStorage.setItem("email", email);
        //   // Set a cookie
        //   Cookies.set('token', token, { expires: 7 }); // expires in 7 days
        //   if (preRoute) {
        //     router.push(preRoute);
        //   } else {
        //     console.log("hello")
        //     router.push("/dashboard");
        //   }
        //   localStorage.removeItem("pre_route");
        //   // page reload 
        //   // window.location.reload()
        // }
      

        return <div>Loading................</div>;
      } catch (error) {
        setDetailsButtonDisabled(false);
        console.log(error)
        setMsg(error?.response?.data?.message);
        if (error?.response?.data) {
          error.response?.data?.errorMessages.map(msg =>  toast.error(msg?.message))
        } else {

          toast.error(error?.response?.data?.message)
        }
        setIsLoading(false);
        setDetailsButtonDisabled(false);
      }
    } else {
      setPError("The phone field minimum 11 digits");
      setDetailsButtonDisabled(false);
    }
  };

  return (
    <div className="pt-20">
      <div className="flex justify-center items-center">
        <div className="card flex-shrink-0 w-full max-w-lg shadow-2xl bg-white text-gray-600">
          <div className="card-body">
            <div>
              <div className="img border-b flex items-center justify-center pb-3 border-gray-200">
                <Image
                  src={logo}
                  alt="logo"
                  width={200}
                  height={100}
                  className="w-1/4 md:rounded-b-md"
                />
              </div>
              <h3 className="text-xl mt-2 font-bold text-[#1A1B1A] ">
                Sign Up
              </h3>
            </div>


            <form onSubmit={handleSubmit(handleSigiUp)}>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Name</span>
                </label>
               <div className="relative w-full">
               <input
                  placeholder="Enter your name"
                  type="text"
                  {...register("name", { required: true })}
                  className="input w-full input-bordered bg-[#d8e7ff7d] rounded shadow input-sm"
                />
                 <span className=" absolute right-4 top-2 ">
                 <CiUser />
                  </span>
               </div>
                {errors.name && (
                  <span className="text-red-700">
                    Please provited your name
                  </span>
                )}
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Email</span>
                </label>
                <div className="relative w-full">
                  <input
                    placeholder="Enter your email"
                    type="email"
                    {...register("email", { required: true })}
                    className="input w-full input-bordered bg-[#d8e7ff7d] rounded shadow input-sm"
                  />
                  <span className=" absolute right-4 top-2 ">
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
                  <span className="label-text font-semibold">Phone</span>
                </label>
               <div className="relative w-full"> 
               <input
                  type="tel"
                  placeholder="+88 01********"
                  {...register("phone", { required: true })}
                  className="input w-full input-bordered bg-[#d8e7ff7d] rounded shadow input-sm"
                />
                 <span className=" absolute right-4 top-2 ">
                 <IoPhonePortraitOutline />
                  </span>
               </div>
                {errors.phone && (
                  <span className="text-red-700">
                    Please provited your phone number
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
                    className="input input-bordered bg-[#d8e7ff7d] rounded shadow input-sm  w-full"
                    type={showPassword ? "text" : "password"}
                    {...register("password", { required: true })}
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="focus:outline-none absolute right-4 top-2 "
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible />
                    ) : (
                      <AiOutlineEye />
                    )}
                  </button>
                </div>
                {errors?.password && (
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
              <div className="form-control">
                <label className="cursor-pointer label justify-start gap-2">
                  <input type="checkbox" className="checkbox  checkbox-xs" />
                  <span className="label-text">Remember me</span>
                </label>
              </div>
              <span className="py-1 text-center text-red-400">{msg}</span>
              <span className=" text-center text-red-700">{pError}</span>
              <div className="form-control mt-2">
                <input
                  type="submit"
                  className="btn border-none bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2] transition text-white"
                  value="Sign Up"
                  disabled={detailsButtonDisabled} // Disable the button when loading
                />
              </div>
            </form>
            <div>
              <div className="text-center p-1 text-sm">
                <span>Already have an account?</span>{" "}
                <span>
                  <Link href="/login" className="text-[#346FB7] font-semibold">
                    Sign In
                  </Link>
                </span>
              </div>
             <GoogleSignIn></GoogleSignIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
