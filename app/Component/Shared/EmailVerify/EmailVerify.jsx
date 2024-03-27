"use client"
import logo from "@@/assets/logo/logo.png"
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Cookies from 'js-cookie';
import { BASEURL } from "@/Constant";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

const EmailVerify = () => {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [email, setEmail] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const emailFromLocalStorage = localStorage.getItem('email');
                return emailFromLocalStorage
            }
        }
    );
    const [preRoute, setPreRoute] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('pre_route');
                return userIdFromLocalStorage
            }
        }
    );
    const [timer, setTimer] = useState(120); // Initial countdown timer value
    const [resendDisabled, setResendDisabled] = useState(true);
    // const [inputValues, setInputValues] = useState(['', '', '', '']);
    const [inputValues, setInputValues] = useState(null);

    useEffect(() => {
        const interval = setInterval(() => {
            if (timer > 0) {
                setTimer(timer - 1);
            } else {
                setResendDisabled(false);
                clearInterval(interval);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [timer]);

  
    //=====================================================
    //<<<<< This code for Email Varification >>>>>>>>>
    //=====================================================
    const LoginWithOtp = async (event) => {
        setIsLoading(true)
        event.preventDefault();
        const data = {
            email: email,
            verificationCode: inputValues,
        }
        // console.log(data)
        try {
            const response = await axios.post(`${BASEURL}/user/verify-user`, data);

            console.log(response?.data)
            const decodedToken = jwtDecode(response?.data?.data?.accessToken);
            console.log(decodedToken)
            const id = decodedToken?._id;
            const name = decodedToken?.name;
            const token = response?.data?.data?.accessToken;
            const message = response?.data?.message;

            if (name) {
              setInputValues(null);
              localStorage.setItem("user_id", id);
              localStorage.setItem("user_name", name);
              localStorage.setItem("token", token);
              // Set a cookie
              Cookies.set('token', token, { expires: 7 }); // expires in 7 days
              setIsLoading(false)
              if (preRoute) {
                router.push(preRoute);
              } else {
                console.log("hello")
                router.push("/dashboard");
              }
              localStorage.removeItem("pre_route");
              localStorage.removeItem("email");
            }else(
                toast.error("Unauthorize")
            )
            toast.success(message);
            setIsLoading(false)
            return response.data;
        } catch (error) {
            setIsLoading(false)
            console.log(error.response.data.message);
            toast.error(error.response.data.message);
            // throw new Error(error);
        }
    };
    //=====================================================
    //<<<<< This code for Email resend >>>>>>>>>
    //=====================================================
    const handleResend = async () => {
        const data = {
            email: email,
        }
        try {
            const response = await axios.post(`${BASEURL}/user/resend-verification-code`, data);

            console.log(response.data)
            // Reset timer and any other necessary state
            setTimer(120);
            setResendDisabled(true);
            setInputValues(null)
            return response.data;
        } catch (error) {

            console.log(error.response.data);
            throw new Error(error.response.data.message);
        }
    };
    return (
        <>
            <div className="h-screen flex justify-center items-center">
                <div className="card flex-shrink-0 w-full max-w-md shadow-2xl bg-white text-gray-600">
                    <div className="card-body">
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
                        </div>
                        <div className="">
                            <div>
                                <h3 className="text-2xl md:my-3 font-bold capitalize">
                                    Email Verification
                                </h3>
                                <p className="text-xs font-semibold my-2 md:my-5">
                                    The email with a verification code was sent to the specified{" "}
                                    <span className="font-bold text-black">{email}</span>. If this email is
                                    not yours and you misspelled it, <Link href="/signup" className="border-b font-semibold">
                                            Sign Up
                                        </Link>
                                </p>
                            </div>

                            <form onSubmit={LoginWithOtp}>
                                {/* <div className="input_box grid grid-cols-4 gap-8 my-3">
                                    {inputValues.map((value, index) => (
                                        <input
                                            key={index}
                                            type="text"
                                            maxLength={1}
                                            placeholder="0"
                                            value={value}
                                            onChange={(e) => handleChange(index, e.target.value)}
                                            required
                                            className="input bg-[#d8e7ff7d] text-center font-bold text-xl w-full  input-bordered"
                                        />
                                    ))}
                                </div> */}
                                <div className="input_box  my-3">
                                    <input
                                        type="number"
                                        placeholder="Enter your OTP code"
                                        value={inputValues}
                                        onChange={(e) => setInputValues(e.target.value)}
                                        required
                                        className="input bg-[#d8e7ff7d] text-center font-bold text-lg w-full  input-bordered"
                                    />
                                </div>
                                <div id="time_count" className="text-[#64748B] text-sm pt-4">
                                    {timer > 0
                                        ?
                                        <span>{`Send again in ${timer} seconds`}</span>
                                        :
                                        <span
                                            onClick={handleResend}
                                            className="text-green-600 cursor-pointer font-semibold my-2 text-sm"
                                        // className="btn border-none bg-gradient-to-r from-[#199332] to-[#5CB324] hover:bg-gradient-to-r text-lg hover:from-[#5CB324] hover:to-[#199332] transition text-white"
                                        >
                                            Re-Send
                                        </span>
                                    }
                                </div>
                                {/* {
                                    resendDisabled &&
                                    !timer > 0 && (
                                        <span
                                            onClick={handleResend}
                                            className="text-green-600 font-semibold my-2 text-sm"
                                        // className="btn border-none bg-gradient-to-r from-[#199332] to-[#5CB324] hover:bg-gradient-to-r text-lg hover:from-[#5CB324] hover:to-[#199332] transition text-white"
                                        >
                                            Resend
                                        </span>
                                    )} */}
                                <div className="form-control mt-6">
                                    <input
                                    disabled={isLoading}
                                        type="submit"
                                        className="btn text-md border-none bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2] transition text-white"
                                        value={isLoading ? "Loading..." : "Submit"}
                                    />
                                </div>
                            </form>
                            <div>
                                {/* <div className="text-center p-1 mt-4 text-sm">
                                    <span>Dont have an Account?</span>{" "}
                                    <span>
                                        <Link href="/signup" className="text-primary font-semibold">
                                            Sign Up
                                        </Link>
                                    </span>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EmailVerify;
