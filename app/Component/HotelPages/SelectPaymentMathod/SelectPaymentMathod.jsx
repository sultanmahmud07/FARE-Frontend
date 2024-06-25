"use client";
import React, { useEffect, useState } from "react";
import bkash from "@@/assets/payment2/bkash_payment_logo.png";
import nagad from "@@/assets/payment2/Nagad-Horizontal-Logo.wine.svg";
import visa from "@@/assets/payment2/visa-logo-png-transparent.png";
import master from "@@/assets/payment2/MasterCard_Logo.svg.png";
import dbbl from "@@/assets/payment2/dutch-banglapng.png";
import Image from "next/image";
import axios from "axios";
import { MdAccessTimeFilled } from "react-icons/md";
import { BsHandIndexThumb } from "react-icons/bs";
import HotelPaymentCard from "./PaymentCard/HotelPaymentCard";
import { BASEURL, WEBURL } from "@/Constant";
import { useRouter, useSearchParams } from "next/navigation";
import ssl from "@@/assets/payment2/ssl.png";
import multiplePayment from "@@/assets/payment2/multiple-payment-2.png";
import manuBkash from "@@/assets/payment2/1.png";
import manuNagad from "@@/assets/payment2/2.png";
import manuCard from "@@/assets/payment2/3.png";
import i1 from "@@/assets/payment2/multiple-mathod/i-1.png";
import i2 from "@@/assets/payment2/multiple-mathod/i-2.png";
import i3 from "@@/assets/payment2/multiple-mathod/i-3.png";
import i4 from "@@/assets/payment2/multiple-mathod/i-4.png";
import Timer from "./TimeCount/TimeCount";
import SSLPaymentCard from "./SSLPaymentCard/SSLPaymentCard";

import toast from "react-hot-toast";


const SelectPaymentMathod = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const order_id = searchParams.get('booking_id');
    const [bookingData, setBookingData] = useState([]);
    const [activeTab, setActiveTab] = useState(4);
    const [isLoading, setIsLoading] = useState(false);
    const [detailsButtonDisabled, setDetailsButtonDisabled] = useState(false);

    const handleTabChange = (tabNumber) => {
        setActiveTab(tabNumber);
    };

    const getBookingDetails = async () => {
        try {
            const response = await axios.get(
                `${BASEURL}/user/confirmed-booking/${order_id}`,
                {
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                        Authorization: localStorage.getItem("token"),
                    },
                }
            );
            // console.log('response', response.data.data)
            setBookingData(response.data.data)

        } catch (error) {
            console.error("Error fetching data:", error);
            setDetailsButtonDisabled(false);

        }
    };

    const multiplePaymentMethod = [
        {
            id: 1,
            img: i1,
        },
        {
            id: 2,
            img: i2,
        },
        {
            id: 3,
            img: i3,
        },
        {
            id: 4,
            img: i4,
        },
    ]


    useEffect(() => {
        if (order_id) {
            getBookingDetails()
        }
    }, [order_id]);


    const redirectToOnlinePayment = (mathod) => {
        console.log(mathod)
        setIsLoading(true);
        setDetailsButtonDisabled(true);
        if (mathod === "bkash") {
            router.push(`${WEBURL}/payment/${mathod}/pay-now/${order_id}`);
        }
        if (mathod === "nagad") {
            router.push(`${WEBURL}/payment/${mathod}/pay-now/${order_id}`);
        }
        if (mathod === "visa") {
            router.push(`${WEBURL}/payment/card/v1/pay-now/${mathod}/${order_id}`);
        }
        if (mathod === "master") {
            router.push(`${WEBURL}/payment/card/v1/pay-now/${mathod}/${order_id}`);
        }
        if (mathod === "nexus") {
            router.push(`${WEBURL}/payment/card/v1/pay-now/${mathod}/${order_id}`);
        }
    };
    const RedirectSSL = async () => {
        setIsLoading(true);
        setDetailsButtonDisabled(true);
        const data = {
            orderId: bookingData?.orderId
        }
        try {
            const response = await axios.post(`${BASEURL}/payment/ssl/pay-now`, data,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response)
            console.log(response?.data?.data);
            const url = response?.data?.data;

            // Open new window with the URL
            if (url) {
                window.open(url, '_blank');
            } else {
                toast.error("There are some problem!")
            }
            setIsLoading(false);
            setDetailsButtonDisabled(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setIsLoading(false);
            setDetailsButtonDisabled(false);
        }
    };
    // console.log(bookingData)
    return (
        <div className="main_container md:pt-12">
            <div className=" payment-margin  mb-20 md:mb-52">
                <div className="payment-title w-full p-5 md:px-10 mb-5 shadow-md rounded-md bg-white">
                    <h4 className="text[#1A1B1A] uppercase font-bold text-xs md:text-base ">
                        Booking Confirmed. Complete payment before timeout
                    </h4>
                    <div className="flex flex-col-reverse md:flex-row justify-between ">
                        <div className="flex flex-col gap-1 uppercase text-xs md:text-sm text-[#5A5A5A] mt-1">
                            <p className="">Order id : {bookingData?.orderId}</p>
                            <p className="">name :  {bookingData?.userName}</p>
                            <p className="">due amount :  BDT {bookingData?.dueAmount}</p>
                        </div>
                        <div className="text[#1A1B1A] text-xl md:text-3xl my-3 md:my-0 font-bold">
                            <h4 className="flex items-center gap-2 md:gap-4 relative">
                                {/* <span className=""><MdAccessTimeFilled /></span><span>20 : 00</span> */}
                                <p className="flex items-center gap-2"><MdAccessTimeFilled /><Timer></Timer></p>
                                <p className="absolute top-5 md:top-8 left-2 md:right-3 flex items-center text-xs justify-center gap-4 ml-5 md:ml-12 md:gap-8"><span>min</span><span>sec</span></p>
                            </h4>
                        </div>
                    </div>
                </div>
                <div className="all-payment-method my-5 md:my-10 flex gap-3 flex-col md:flex-row w-full">
                    <div className=" md:w-[400px]">
                        <div className="flex text-sm flex-col gap-2 shadow text-left w-full bg-white">
                            <button
                                className={`w-full text-gray-600 font-semibold p-2 px-4 flex gap-2 items-center  ${activeTab === 4 ? "bg-secondary text-white" : ""
                                    }`}
                                onClick={() => handleTabChange(4)}
                            >
                                <span className="">
                                    <Image className="w-7" src={manuCard} alt="visa card" />
                                </span>
                                <span className="">Debit/Credit Card (USD)</span>{" "}
                            </button>
                            <button
                                className={`w-full text-gray-600 font-semibold p-2 px-4 flex gap-2 items-center ${activeTab === 3 ? "bg-secondary text-white" : ""
                                    }`}
                                onClick={() => handleTabChange(3)}
                            >
                                <span className="">
                                    <Image className="w-7" src={manuCard} alt="visa card" />
                                </span>
                                <span className="">Debit/Credit Card (BDT)</span>{" "}
                            </button>
                            <button
                                className={`w-full text-gray-600 font-semibold p-2 px-4 flex gap-2 items-center  ${activeTab === 1 ? "bg-secondary text-white" : ""
                                    }`}
                                onClick={() => handleTabChange(1)}
                            >
                                <span className="">
                                    <Image className="w-7" src={manuBkash} alt="visa card" />
                                </span>
                                <span className="">bKash</span>{" "}
                            </button>
                            <button
                                className={`w-full text-gray-600 font-semibold p-2 px-4 flex gap-2 items-center ${activeTab === 2 ? "bg-secondary text-white" : ""
                                    }`}
                                onClick={() => handleTabChange(2)}
                            >
                                <span className="">
                                    <Image className="w-7" src={manuNagad} alt="visa card" />
                                </span>
                                <span className="">Nagad</span>{" "}
                            </button>
                        </div>
                    </div>

                    <div className="w-full flex justify-center">
                        {activeTab === 4 && (
                            <div className="new-payment w-full md:w-[500px] ">
                                {isLoading ? (
                                    <div className="loader-line new-absulet"></div>
                                ) : (
                                    <div className="h-[3px]"></div>
                                )}
                                <div className="logo my-5 grid grid-cols-4 gap-3 md:mb-8">
                                    {
                                        multiplePaymentMethod.map((item, i) => {
                                            return (
                                                <div key={item.id} className="w-full shadow rounded-sm p-2">
                                                    <Image className="w-full" src={item.img} alt="" />
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                <SSLPaymentCard bookingData={bookingData} />
                                <button
                                    className="btn btn-sm w-full hover:bg-[#285DA9] bg-[#285DA9] text-white border-none flex items-center gap-2"
                                    onClick={() => RedirectSSL()}
                                    disabled={detailsButtonDisabled}
                                >
                                    <span>
                                        <BsHandIndexThumb />{" "}
                                    </span>{" "}
                                    Pay BDT {bookingData?.dueAmount}
                                </button>
                            </div>
                        )}
                        {activeTab === 1 && (
                            <div className="new-payment w-full md:w-[500px] ">
                                {isLoading ? (
                                    <div className="loader-line new-absulet"></div>
                                ) : (
                                    <div className="h-[3px]"></div>
                                )}
                                <div className="logo my-5 flex items-centerm justify-center">
                                    <Image className="w-64" src={bkash} alt="" />
                                </div>
                                <HotelPaymentCard bookingData={bookingData} />
                                <button
                                    className="btn btn-sm w-full bg-[#E2126D] hover:bg-[#E2126D] text-white border-none flex items-center gap-2"
                                    onClick={() => redirectToOnlinePayment("bkash")}
                                    disabled={detailsButtonDisabled}
                                >
                                    <span>
                                        <BsHandIndexThumb />{" "}
                                    </span>{" "}
                                    Pay BDT {bookingData?.dueAmount}
                                </button>
                            </div>
                        )}
                        {activeTab === 2 && (
                            <div className="new-payment w-full md:w-[500px]  ">
                                {isLoading ? (
                                    <div className="loader-line new-absulet"></div>
                                ) : (
                                    <div className="h-[3px]"></div>
                                )}
                                <div className="logo  flex items-centerm justify-center">
                                    <Image className="w-52" src={nagad} alt="" />
                                </div>
                                <HotelPaymentCard bookingData={bookingData} />

                                <button
                                    type="button"
                                    className="btn btn-sm w-full bg-[#EC1C24] hover:bg-[#EC1C24] text-white border-none flex items-center gap-2"
                                    onClick={() => redirectToOnlinePayment("nagad")}
                                    disabled={detailsButtonDisabled}
                                >
                                    <span>
                                        <BsHandIndexThumb />{" "}
                                    </span>{" "}
                                    Pay BDT {bookingData?.dueAmount}
                                </button>
                            </div>
                        )}
                        {activeTab === 3 && (
                            <div className="new-payment w-full md:w-[500px]  ">
                                {isLoading ? (
                                    <div className="loader-line new-absulet"></div>
                                ) : (
                                    <div className="h-[3px]"></div>
                                )}
                                <h2 className="text-xl font-bold capitalize my-6">select your payment method</h2>
                                <HotelPaymentCard bookingData={bookingData} />
                                <div className="flex justify-between items-center gap-6 mt-6">
                                    <button
                                        onClick={() => redirectToOnlinePayment("visa")}
                                        // onClick={() => toast("This method is not available right now. try another method")}
                                        type="button"
                                        className="w-full flex items-center h-full"
                                        disabled={detailsButtonDisabled}
                                    >
                                        <div className="w-full flex items-center rounded shadow button-hober">
                                            <Image className="w-full" src={visa} alt="visa card" />
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => redirectToOnlinePayment("master")}
                                        // onClick={() => toast("This method is not available right now. try another method")}
                                        className="w-full h-full"
                                        disabled={detailsButtonDisabled}
                                    >
                                        <div className="w-full rounded shadow button-hober">
                                            <Image className="w-full" src={master} alt="visa card" />
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => redirectToOnlinePayment("nexus")}
                                        // onClick={() => toast("This method is not available right now. try another method")}
                                        className="w-full h-full"
                                        disabled={detailsButtonDisabled}
                                    >
                                        <div className="w-full rounded shadow  button-hober">
                                            <Image className="w-full" src={dbbl} alt="visa card" />
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SelectPaymentMathod;
