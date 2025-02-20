import { IoLocationOutline } from "react-icons/io5";
import { SlDislike, SlLike } from "react-icons/sl";
import { FaRegEdit, FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { BASEURL } from "@/Constant";
import Spinner from "@/app/Component/Shared/Spinner";

const ReviewHistory = () => {
    const [userId, setUserId] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('user_id');
        }
    });

    const [isLoading, setIsLoading] = useState(true);
    const [reviewData, setReviewData] = useState([]);

    const fetchReviewData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${BASEURL}/user/my-review/${userId}`, {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: localStorage.getItem("token")
                }
            });
            setReviewData(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchReviewData();
        }
    }, [userId]);

    if (isLoading) {
        return <Spinner />;
    }

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return `Booking on ${date.getDate()} ${date.toLocaleString('en-US', { month: 'short' })} ${date.getFullYear()}`;
    };

    return (
        <div className="flex flex-col gap-3 md:gap-5">
            {reviewData?.length > 0 ? (
                reviewData.map((item, index) => (
                    <div key={index} className="p-5 md:px-8 shadow-md rounded border">
                        <h5 className="text-sm font-normal my-2">{formatDate(item?.createdAt)}</h5>
                        <div className="flex flex-col md:flex-row md:items-center gap-3 text-sm">
                            <div className="w-20 h-20">
                                <Image src={item?.hotelLogo} width={100} height={100} className="rounded w-full object-cover" alt="Hotel-image" />
                            </div>
                            <div>
                                <h5 className="text-lg">{item?.hotelName}</h5>
                                <p className="flex items-center">
                                    <span className="me-2"><IoLocationOutline /></span>{item.hotelAddress}
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 md:mt-10">
                            <div className="flex items-center justify-between">
                            <div className="flex">
                                        {/* Display stars based on the rating */}
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <FaStar
                                                key={star}
                                                className={star <= item.ratting ? "text-yellow-500" : "text-gray-300"}
                                            />
                                        ))}
                                    </div>
                                <div className="flex items-center gap-2 md:gap-5">
                                  <div className="flex items-center gap-3 md:gap-5">
                                        <SlLike className="" />
                                        <SlDislike className="" />
                                    </div>
                                    <button className="review-btn flex items-center gap-2 bg-primary p-2 px-3 md:px-7 text-sm rounded shadow text-white"><span className=""><FaRegEdit /></span>Edit</button>
                                </div>
                            </div>
                            <div className="my-5">
                                <p className="text-sm">{item.texts}</p>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <h3 className="text-center text-gray-400 mt-4 py-24">No Review available</h3>
            )}
        </div>
    );
};

export default ReviewHistory;
