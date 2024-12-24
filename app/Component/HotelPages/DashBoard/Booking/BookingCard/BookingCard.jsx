import { BASEURL } from '@/Constant';
import axios from 'axios';
import Link from 'next/link';

import toast from "react-hot-toast";
import ConfirmationModal from '../BookingCancelConfermation/BookingCancelConfermation';
import { useState } from 'react';

const BookingCard = ({ item, fetchBookingData }) => {
    const [cancelBooking, setCancelBooking] = useState(null);
    const { hotel_name, bookingId, check_in_date, dueAmount, paybleAmount, totalPrice, createdAt, bookingStatus, check_out_date, bookingInfo, booking_date, paymentStatus, amount, adult, child, room, number, booking_id, booking_status } = item;
   
    // console.log(item)
    const paymentUrl = `/hotel/select-payment?booking_id=${bookingId}`
    // console.log('paymentStatus',paymentStatus);
    const cencelModal = () => {
        setCancelBooking(null)
    };

    const handleBookingCancel = async () => {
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
                toast.success(response?.data?.message)
                fetchBookingData()
            }
        } catch (error) {
            console.error('Booking cancel error:', error);
        }
    };
 
 // Calculate how many days ago
 const calculateDaysAgo = (date) => {
     const currentDate = new Date();
     const givenDate = new Date(date);

     // Calculate the difference in time (milliseconds)
     const differenceInTime = currentDate - givenDate;

     // Convert milliseconds to days
     const differenceInDays = Math.floor(differenceInTime / (1000 * 60 * 60 * 24));

     return differenceInDays;
 };

 const daysAgo = calculateDaysAgo(createdAt);
 console.log(item)
    return (
        <div className='grid md:grid-cols-7 grid-cols-2 gap-3 boking-data-main '>
            <div className="booking-data">
                <h5 className="booking-data-title">Hotel name</h5>
                <Link href={`/hotel/${item?.hotelSlag}`}><p className='hover:text-primary transition font-semibold'>{item?.hotelName}</p></Link>
                <Link href={`/dashboard/booking/${bookingId}`}><p className='hover:text-primary underline font-semibold'>Booking id:{item.bookingId}</p></Link>
                {/* <p>Booking Status: <span className='text-secondary font-bold capitalize'>{item?.bookingStatus}</span></p> */}
            </div>
            <div className="booking-data">
                <h5 className="booking-data-title">amount</h5>
                <p>
                    {paymentStatus === 'paid' ? (
                        <span>Paid amount: {paybleAmount}</span>
                    ) : (
                        <span>Payable amount: {paybleAmount}</span>
                    )}
                </p>
                <p>Due amount: {dueAmount}</p>
                <p>Total amount : {totalPrice}</p>
            </div>

            <div className="booking-data">
                <h5 className="booking-data-title">Guest</h5>
                {
                    item?.BookedRoomdata?.roomData?.map((info, i) => {
                        return (
                            <div key={i}>
                                <p>Adult:{info.totalAdult}</p>
                                <p>Child: {info.totalChild}</p>
                                <p>Room: {info.totalRoom}</p>
                            </div>
                        )
                    })
                }

            </div>
            <div className="booking-data">
                <h5 className="booking-data-title">Availability</h5>
                <p>{check_in_date}</p>
                <p className='ml-5'>To</p>
                <p>{check_out_date}</p>
            </div>
            <div className="booking-data">
                <h5 className="booking-data-title">booking date</h5>
                <span>{new Date(createdAt).toLocaleString()}</span>
                <p>{daysAgo == 0 ? "Today" : `${daysAgo} days ago`}</p>
            </div>
            <div className="booking-data">
                <h5 className="booking-data-title">Number</h5>
                <p>{item?.primaryContact?.number}</p>
            </div>
            <div className="booking-data">
                <h5 className="booking-data-title">status</h5>
                <div className="flex flex-col items-start">
                    <button className={`${bookingStatus == "canceled" ? "bg-red-500" : "bg-primary"} booking-data-btn  text-white `}>{item?.bookingStatus}</button>
                    {
                        bookingStatus == "pending" &&
                        <>
                            <Link className='w-full' href={paymentUrl}>
                                <button className="booking-data-btn text-[#36D399] border-2 border-[#36D399]">Pay Now</button>
                            </Link>
                            <label
                                onClick={() => setCancelBooking(item)}
                                htmlFor="confirmation-modal"
                                className="booking-data-btn text-[#1A1B1A] text-center cursor-pointer border-2 border-[#1A1B1A]"
                            >
                                Cancel
                            </label>
                            {/* <button onClick={() => handleBookingCancel()} className="booking-data-btn text-[#1A1B1A] border-2 border-[#1A1B1A]">Cancel</button> */}
                        </>
                    }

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

export default BookingCard