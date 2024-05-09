"use client"
import { BASEURL } from "@/Constant";
import Spinner from "@/app/Component/Shared/Spinner";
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
    const [isLoading, setIsLoading] = useState(true)
    const [transactionData, setTransactionData] = useState([]);
    // User profile data load here =======================
    const fetchTransactionData = async () => {
        setIsLoading(true)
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
            setIsLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error);
            setIsLoading(false)
        }
    };
    useEffect(() => {
        if (userId) {
            fetchTransactionData()
        }
    }, [userId]);
    if(isLoading){
        return(<Spinner></Spinner>)
    }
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
