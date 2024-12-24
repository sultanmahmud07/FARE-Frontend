"use client"
import { BASEURL } from '@/Constant';
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Link from 'next/link';
import toast from "react-hot-toast";
// import { format, render, cancel, register } from 'timeago.js';
import ConfirmationModal from '../BookingCancelConfermation/BookingCancelConfermation';
import { useSearchParams } from "next/navigation";
import Spinner from '@/app/Component/Shared/Spinner';

const BookingDetails = ({ bookingId }) => {
    // http://localhost:3000/dashboard/booking/5577?message=Your%20Payment%20Is%20successful
    // http://localhost:3000/dashboard/booking/5660?message=Cancel?payment_status=0&msg=You%20have%20canceled%20Payment%20Procedure
    const [bookingData, setBookingData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [cancelBooking, setCancelBooking] = useState(null);
    const searchParams = useSearchParams()
    const cancelMessage = searchParams.get('msg');
    const successMessage = searchParams.get('message');
    // console.log(cancelMessage)
    // console.log(successMessage)

    // console.log(bookingId)
    const cencelModal = () => {
        setCancelBooking(null)
    };
    const bookingDetailsData = async () => {
        setIsLoading(true)
        try {
            const response = await axios.get(`${BASEURL}/user/booking/details/${bookingId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response.data)
            setBookingData(response?.data?.data);
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
            console.error('Error fetching data:', error);
        }
    };
    useEffect(() => {
        bookingDetailsData();
    }, [bookingId]);

    const handleBookingCancel = async () => {
        setIsLoading(true)
        const data = {
            paymentStatus: "canceled"
        }
        try {
            const response = await axios.patch(`${BASEURL}/user/cancel-booking/${bookingId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response)
            console.log(response?.data);
            if (response?.data?.success) {
                setIsLoading(false)
                toast.success(response?.data?.message)
                bookingDetailsData()
            }
        } catch (error) {
            setIsLoading(false)
            console.error('Booking cancel error:', error);
        }
    };
    useEffect(() => {
        if (successMessage == "Your Payment Is successful") {
            toast.success(successMessage)
        }
        if (cancelMessage == "You have canceled Payment Procedure") {
            toast.error(cancelMessage)
        }
    }, [successMessage, cancelMessage])
    if (isLoading) {
        return (<Spinner></Spinner>)
    }

    console.log(bookingData?.result?.dueAmount)
    const paymentUrl = `/hotel/select-payment?booking_id=${bookingId}`
    return (
        <div className='flex flex-col gap-5'>
            <div className="bg-white shadow-md rounded  p-4 text-sm text-[#204F5E]">
                <div className=" grid grid-cols-6">
                    <div className="col-span-2">
                        <div className="flex flex-col gap-1 ">
                            <h4 className=' font-semibold  flex items-center gap-4'><span className='text-[#A6A6A6] uppercase'>Hotel name:</span> <span className='text-[##204F5E] capitalize'>{bookingData?.hotelName}</span></h4>
                            <span>Booking Details: {bookingData?.result?.bookingId}</span>
                            <p>Booking Status: <span className='text-secondary font-bold capitalize'>{bookingData?.result?.bookingStatus}</span></p>
                        </div>
                    </div>
                    <div className="col-span-4 grid grid-cols-3">
                        <div className="flex flex-col gap-1 ">
                            <p className='text-[#A6A6A6] font-semibold uppercase'>Availability</p>
                            <span>Check In: {bookingData?.result?.check_in_date}</span>
                            <span>Check Out: {bookingData?.result?.check_out_date}</span>
                        </div>
                        <div className="flex flex-col gap-1 ">
                            <p className='text-[#A6A6A6] font-semibold uppercase'>Primary contact</p>
                            <span>{bookingData?.result?.primaryContact?.name}</span>
                            <span>{bookingData?.result?.address}</span>
                        </div>
                        <div className="flex flex-col gap-1 ">
                            <p className='text-[#A6A6A6] font-semibold uppercase'>contact number</p>
                            <span>{bookingData?.result?.primaryContact?.number}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between my-3">
                    <div className="flex items-center gap-3 ">
                        <p className='text-[#A6A6A6] font-semibold uppercase'>Payment status</p>
                        {
                            bookingData?.result?.paymentStatus == "paid" &&
                            <button type="button" className='btn btn-xs  bg-green-600 hover:bg-green-600 border-2 px-5 border-green-600 text-white capitalize'>{bookingData?.result?.paymentStatus}</button>
                        }
                        {
                            bookingData?.result?.paymentStatus == "unpaid" &&
                            <button type="button" className='btn btn-xs cursor-wait bg-red-600 hover:bg-red-700 text-white'>Unpaid</button>

                        }
                        <div className={`flex items-center gap-3 ${bookingData?.result?.bookingStatus == "pending" ? "block" : "hidden"}`}>
                            <label
                                onClick={() => setCancelBooking(bookingData)}
                                htmlFor="confirmation-modal"
                                className='btn btn-xs border border-black text-black bg-none'
                            >
                                Cancel
                            </label>
                            <Link href={paymentUrl}>
                                <button type="button" className='btn btn-xs btn-success text-white'>Pay Now</button>
                            </Link>
                            {/* <button onClick={() => handleBookingCancel()} type="button" className='btn btn-xs border border-black text-black bg-none'>Cancel</button> */}
                        </div>
                    </div>
                    <div className="time">

                        {/* <p className='mr-5'>{format('2016-06-12', 'en_US')}</p> */}
                    </div>
                </div>
            </div>
            <div className="bg-white shadow-md rounded  p-4 text-sm text-[#204F5E]">
                <div className="b_top_item grid grid-cols-6 font-bold text-md p-2 capitalize bg-green-100">
                    <div className="col-span-4 grid grid-cols-10">
                        <div className="col-span-4">
                            <h5>{bookingData?.hotelName}</h5>
                        </div>
                        <div className="col-span-2">
                            <p>Adult  </p>
                        </div>
                        <div className="col-span-2">
                            <p>Child </p>
                        </div>
                        <div className="col-span-2">
                            <p>Quantity</p>
                        </div>
                    </div>
                    <div className="col-span-2">
                        <p className='text-center'>Room Summary</p>
                    </div>
                </div>
                <div className="ll mt-4  px-2">
                    {/* items  */}
                    {
                        bookingData?.result?.BookedRoomdata?.roomData?.map((item, i) => {
                            return (
                                <div key={i} className="b_top_item grid grid-cols-6">
                                    <div className="col-span-4 grid grid-cols-10">
                                        <div className="col-span-4">
                                            <h5>{item?.roomName}</h5>
                                        </div>
                                        <div className="col-span-2">
                                            <p>Adult {item?.totalAdult} </p>
                                        </div>
                                        <div className="col-span-2">
                                            <p>Child {item?.totalChild}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p> {item?.totalRoom} Room{item?.totalRoom > 1 && "s"}</p>
                                        </div>
                                    </div>
                                    <div className="col-span-2">
                                        <div className=" flex flex-col gap-3 pb-3">
                                            <p className='grid grid-cols-2 gap-2'>
                                                <span>Room Fee</span>
                                                <span>BDT {item?.roomPrice} X ({item?.totalDays} days)</span>
                                            </p>
                                            <p className='grid grid-cols-2 gap-2'>
                                                <span>Due Amount</span>
                                                <span>BDT {bookingData?.result?.dueAmount}</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                    <div className="b_top_item grid grid-cols-6">
                        <div className="col-span-4">

                        </div>
                        <div className="col-span-2">
                            <p className='grid grid-cols-2 gap-2 border-b pb-2'>
                                <span className='text-xs'>Extra Service included</span>
                                {/* <span>BDT 0</span> */}
                            </p>
                            <p className='grid grid-cols-2 gap-2 text-black my-2 font-bold'>
                                <span>Total Cost</span>
                                <span>BDT {bookingData?.result?.totalPrice} Only</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {
                cancelBooking && <ConfirmationModal
                    title={`Are you sure you want to cancel?`}
                    message={`If you cancel this booking. It cannot be undo`}
                    closeModal={cencelModal}
                    successAction={handleBookingCancel}
                    successButton={`Confirm`}
                    modalData={cancelBooking}
                ></ConfirmationModal>
            }
        </div>
    )
}

export default BookingDetails