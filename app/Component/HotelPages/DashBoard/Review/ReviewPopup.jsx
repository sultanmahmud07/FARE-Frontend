"use client";
import { BASEURL } from "@/Constant";
import axios from "axios";
import React, { useState } from "react";
import { FaTimes, FaStar } from "react-icons/fa";
import Swal from 'sweetalert2'

const ReviewPopup = ({ onClose, roomData, refetch }) => {
    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState("");

    const handleStarClick = (star) => {
        setRating(star);
    };

    const handleSubmit = async () => {
        const data = {
            hotel_id: roomData?.hotelId,
            user_id: localStorage.getItem("user_id"),
            texts: reviewText,
            ratting: rating,
            booking_id: roomData?.bookingId,
        }
       
        try {
            const response = await axios.post(`${BASEURL}/user/add-review`, data,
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
                Swal.fire(
                    'Thanks for your opinions!',
                    `${response?.data?.message}`,
                    'success'
                )
                setRating(0);
                setReviewText("");
                refetch()
                onClose();
            }
        } catch (error) {
            console.error('Review error:', error);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
            <div className="bg-white rounded-lg p-6 shadow-lg w-96 md:w-1/3">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-center">SUBMIT A REVIEW</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                        <FaTimes />
                    </button>
                </div>

                <div className="flex justify-center mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                            key={star}
                            className={`cursor-pointer text-2xl ${rating >= star ? "text-yellow-500" : "text-gray-300"
                                }`}
                            onClick={() => handleStarClick(star)}
                        />
                    ))}
                </div>

                <textarea
                    placeholder="Write your review here..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full p-2 border bg-[#F3FDFD] rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                    rows="3"
                />

                <div className="mt-4 text-center">
                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReviewPopup;
