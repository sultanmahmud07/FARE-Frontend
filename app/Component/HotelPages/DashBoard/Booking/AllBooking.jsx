"use client"
import { useEffect, useState } from "react";
import BookingCard from "./BookingCard/BookingCard";
import axios from "axios";
import { BASEURL } from "@/Constant";
import Spinner from "@/app/Component/Shared/Spinner";

const AllBooking = () => {
    const [userId, setUserId] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('user_id');
                return userIdFromLocalStorage
            }
        }
    );
    const [bookingData, setBooking] = useState([]);
    const [isLoading, setIsLoading] = useState(true)
    // User profile data load here =======================
    const fetchBookingData = async () => {
        setIsLoading(true)
        try {
            const response = await axios.get(`${BASEURL}/user/booking/${userId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            console.log(response?.data)
            setBooking(response?.data?.data);
            setIsLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error);
            setIsLoading(false)
        }
    };
    useEffect(() => {
        if (userId) {
            fetchBookingData()
        }
    }, [userId]);

    if(isLoading){
        return(<Spinner></Spinner>)
    }
    // console.log(bookingData)
    return (
        <div className="bg-white md:p-5 mt-5">
            <h2 className='common-title-css p-5 md:p-0 mb-5 text-center md:text-start'>All Booking</h2>
            {
                bookingData?.length > 0 ?
                    <>
                        {
                            bookingData?.map((item, index) => {
                                return (
                                    <BookingCard key={item._id} item={item} fetchBookingData={fetchBookingData}></BookingCard>
                                )
                            })
                        }</>
                    :

                    <h3 className='text-center text-gray-400 mt-4'>No Booking available</h3>
            }

        </div>
    );
};

export default AllBooking;
