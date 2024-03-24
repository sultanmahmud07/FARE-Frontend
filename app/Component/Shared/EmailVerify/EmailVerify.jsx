"use client"
import logo from "@@/assets/logo/logo.png"
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASEURL } from "@/Constant";

const EmailVerify = () => {
    const email = "hello@gmail.com";
    const token = "ase";
    const [verificationCode, setVerificationCode] = useState('');
    const [timer, setTimer] = useState(30); // Initial countdown timer value
    const [resendDisabled, setResendDisabled] = useState(true);
    const [inputValues, setInputValues] = useState(['', '', '', '']);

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

    const handleChange = (index, value) => {
        const newInputValues = [...inputValues];
        newInputValues[index] = value;
        setInputValues(newInputValues);
        const code = newInputValues.join('');
        setVerificationCode(code);
    };

    const LoginWithOtp = async (event) => {
        event.preventDefault();
        const data = {
            verificationCode: verificationCode,
        }
        console.log(data)
        try {
            const response = await axios.post(`${BASEURL}/user/verify-user`, data);
          
            console.log(response.data)
            // const token = response?.data?.data?.accessToken;
            // const userId = response?.data?.data?.user?._id;
            // const isVerified = response?.data?.data?.user?.isVerified;
      
            // if (response.data.success == true) {
            //   localStorage.setItem("token", token);
            //   localStorage.setItem("user_id", userId);
            //   localStorage.setItem("isVerified", isVerified);
            //   // localStorage.removeItem("email");
            //   navigate("/");
            // }
            return response.data;
          } catch (error) {
          
            console.log(error.response.data);
            throw new Error(error.response.data.message);
          }
    };

    const handleResend = () => {
        // Reset timer and any other necessary state
        setTimer(30);
        setResendDisabled(true);
        // Send verification code again
        console.log("Resending verification code...");
    };
    console.log(verificationCode);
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
                                Enter Verification Code
                                </h3>
                                <p className="text-xs font-semibold my-2 md:my-5">
                                    The SMS with a verification code was sent to the specified{" "}
                                    <span className="font-bold">{email}</span>. If this number is
                                    not yours and you misspelled it, click edit.
                                </p>
                            </div>

                            <form onSubmit={LoginWithOtp}>
                                <div className="input_box grid grid-cols-4 gap-8 my-3">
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
                                        type="submit"
                                        className="btn text-md border-none bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2] transition text-white"
                                        value={"Submit"}
                                    />
                                </div>
                            </form>
                            <div>
                                <div className="text-center p-1 mt-4 text-sm">
                                    <span>Dont have an Account?</span>{" "}
                                    <span>
                                        <Link href="/signup" className="text-primary font-semibold">
                                            Sign Up
                                        </Link>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EmailVerify;
