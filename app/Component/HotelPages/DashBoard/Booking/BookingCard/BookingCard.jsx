import { BASEURL } from '@/Constant';
import axios from 'axios';
import Link from 'next/link';

import toast from "react-hot-toast";

const BookingCard = ({ item, fetchBookingData }) => {
    const { hotel_name, bookingId, bookingInfo, booking_date, paymentStatus, amount, adult, child, room, number, booking_id, booking_status } = item;
    console.log(item)
    const paymentUrl = `/hotel/select-payment?booking_id=${bookingId}`
    // console.log('paymentStatus',paymentStatus);


    const handleBookingCancel = async () => {
        const data = {
            paymentStatus: "canceled"
        }
        try {
            const response = await axios.patch(`${BASEURL}/user/booking/cancel/${bookingId}`, data,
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
    console.log('booking_status',booking_status);
    return (
        <div className='grid md:grid-cols-7 grid-cols-2 gap-3 boking-data-main '>
        <div className="booking-data">
            <h5 className="booking-data-title">Hotel name</h5>
            <p>{item.hotel_name}</p>
            <Link  href={`/dashboard/booking/${bookingId}`}><p className='hover:text-primary font-semibold'>Booking id:{item.bookingId}</p></Link>
        </div>
        <div className="booking-data">
            <h5 className="booking-data-title">amount</h5>
            <p>Total amount : {item.amount}</p>
            <div>
                {booking_status === 'paid' ? (
                    <span>Due amount:0</span>
                ) : (
                    <p>Due amount: {item.amount}</p>
                )}
            </div>

        </div>

        <div className="booking-data">
            <h5 className="booking-data-title">Guest</h5>
            {
                bookingInfo.map((info, i) => {
                    return (
                        <div key={i}>
                            <p>Adult:{info.adult}</p>
                            <p>Child: {info.child}</p>
                            <p>Room: {info.room}</p>
                        </div>
                    )
                })
            }

        </div>
        <div className="booking-data">
            <h5 className="booking-data-title">Availability</h5>
            <p>Check In: {item.check_in}</p>
            <p>Check Out: {item.check_out}</p>
        </div>
        <div className="booking-data">
            <h5 className="booking-data-title">booking date</h5>
            <p>{booking_date}</p>
        </div>
        <div className="booking-data">
            <h5 className="booking-data-title">Number</h5>
            <p>{item.number}</p>
        </div>
        <div className="booking-data">
            <h5 className="booking-data-title">status</h5>
            <div className="flex flex-col items-start">
                <button className="booking-data-btn bg-primary text-white ">{booking_status}</button>
                {
                    booking_status == 'unpaid' &&
                    <>
                        <Link className='w-full' href={paymentUrl}>
                            <button className="booking-data-btn text-[#36D399] border-2 border-[#36D399]">Pay Now</button>
                        </Link>
                        <button onClick={() => handleBookingCancel()} className="booking-data-btn text-[#1A1B1A] border-2 border-[#1A1B1A]">Cancel</button>
                    </>
                }

            </div>
        </div>
    </div>
    )
}

export default BookingCard