"use client"
import Image from "next/image";
import hotel from "@@/assets/hotel-booking.png";
import airTicket from "@@/assets/airticket.png";
import carRental from "@@/assets/car-rental.png";
import dollar from "@@/assets/dollar.png";
import axios from "axios";
import { BASEURL } from "@/Constant";
import { useEffect, useState } from "react";
import AllBooking from "../Booking/AllBooking";


const DashBoard = () => {
    const [userId, setUserId] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('user_id');
                return userIdFromLocalStorage
            }
        }
    );
    const [overViewData, setOverViewData] = useState([]);
     const [bookingData, setBookingData] = useState([]);

    // User Overview data load here =======================
    const fetchOverviewData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/user/booking/overview/${userId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response)
            setOverViewData(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    // User profile data load here =======================
    const fetchBookingData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/user/recent/booking/${userId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response)
            setBookingData(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    useEffect(() => {
        if (userId) {
            fetchOverviewData()
            fetchBookingData()
        }
    }, [userId]);


// console.log(bookingData)

    const data = [
        {
            icon:hotel,
            title:'Total Hotel Booking',
            number:`${overViewData?.totalBooking}`

        },
        {
            icon:airTicket,
            title:'Total Air Ticket',
            number:0.00

        },
        {
            icon:carRental,
            title:'Total Car rental',
            number:0.00

        },

    ]
    // console.log(overViewData)
    return (
     <div className="ll">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-3  p-5 mt-5">
            {data.map((item,index)=>(
                <div key={index} className='text-center overview-box bg-white py-4 rounded'>
                    <Image
                        src={item.icon}
                        alt="hotel"
                        width={500}
                        height={500}
                        placeholder="blur"
                        className="w-[50px] h-[50] m-auto"
                    />
                    <h2 className='overview-title'>{item.title}</h2>
                    <p className='number-css'>{item.number}</p>
                </div>
            ))}

            <div className='text-center overview-box py-4 bg-white rounded'>
                <Image
                    src={dollar}
                    alt="hotel"
                    width={500}
                    height={500}
                    placeholder="blur"
                    className="w-[50px] h-[50] m-auto"
                />
                <h2 className='overview-title'>BDT {overViewData?.totalPrice}  <span className='text-[#0F930F]'>PAID</span></h2>
                {/* <p className='overview-title'>BDT {overViewData?.totalUnPaidBookingAmount}  <span className='text-[#FF212E]'>UNPAID</span></p> */}
                <p className='overview-title'>Balance BDT <span className="font-bold text-yellow-500">{overViewData?.totalUnPaidBookingAmount}</span></p>
            </div>

        </div>
        <AllBooking></AllBooking>
     </div>
    )
}

export default DashBoard