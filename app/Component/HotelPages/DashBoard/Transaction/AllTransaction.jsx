"use client"
import { BASEURL } from "@/Constant";
import axios from "axios";
import { useEffect, useState } from "react";

;

const AllTransaction = () => {
    const [userId, setUserId] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('user_id');
                return userIdFromLocalStorage
            }
        }
    );
    const [transactionData, setTransactionData] = useState([]);
    // User profile data load here =======================
    const fetchTransactionData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/user/my-transaction/${userId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response)
            setTransactionData(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    useEffect(() => {
        if (userId) {
            fetchTransactionData()
        }
    }, [userId]);
    // console.log(transactionData)
    // const transactionData = [
    //     {
    //         payment_method: "bKash",
    //         user_id: "U-658452",
    //         order_id: "O-658452",
    //         booking_id: "B-457589",
    //         hotel_id: "H-54",
    //         amount: "5000",
    //         transaction_id: "T-46857",
    //         paymentID: "P-87549",
    //         account: "01770277616",
    //         note: "your requirement. Here's how you can achieve this in your Next.js component.",
    //     },
    //     {
    //         payment_method: "Nagad",
    //         user_id: "U-658452",
    //         order_id: "O-658452",
    //         booking_id: "B-457589",
    //         hotel_id: "H-54",
    //         amount: "5000",
    //         transaction_id: "T-46857",
    //         paymentID: "P-87549",
    //         account: "01770277616",
    //         note: "your requirement. Here's how you can achieve this in your Next.js component.",
    //     },
    // ]
    return (
        <div className="bg-white md:p-5">
              <h2 className='common-title-css p-5 md:p-0 mb-5 text-center md:text-start'>All Transaction</h2>
            {
                transactionData.length > 0 ?
                    <>
                        {
                            transactionData?.map((item, index) => {
                                console.log(item)
                                return (
                                    <div key={index} className='grid md:grid-cols-5 grid-cols-2 gap-3 boking-data-main text-center'>
                                    <div className="booking-data">
                                        <h5 className="booking-data-title">Booking id</h5>
                                        <p>{item.booking_id}</p>
                                    </div>
                                    <div className="booking-data">
                                        <h5 className="booking-data-title">Amount</h5>
                                        <p>{item.amount}</p>
                                    </div>
                                    <div className="booking-data">
                                        <h5 className="booking-data-title">Payment method</h5>
                                        <p>{item.payment_method}</p>
                                    </div>
                                    <div className="booking-data">
                                        <h5 className="booking-data-title">Transaction id</h5>
                                        <p>{item.transaction_id}</p>
                                    </div>
                                    <div className="booking-data">
                                        <h5 className="booking-data-title">Date</h5>
                                        <p>{item.createdAt}</p>
                                    </div>
            
            
                                </div>
                                )
                            })
                        }</>
                    :

                    <h3 className='text-center text-gray-400 mt-4'>No Transaction available</h3>
            }
        </div>
    );
};

export default AllTransaction;
