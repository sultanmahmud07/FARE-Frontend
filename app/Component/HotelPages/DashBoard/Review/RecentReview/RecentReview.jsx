
import { IoLocationOutline } from "react-icons/io5";
import { SlDislike, SlLike } from "react-icons/sl";
import { FaRegEdit } from "react-icons/fa";
import Image from "next/image";
import { useEffect, useState } from "react";
import Spinner from "@/app/Component/Shared/Spinner";
import { BASEURL } from "@/Constant";
import axios from "axios";
import ReviewPopup from "../ReviewPopup";

const RecentReview = () => {
    const [userId, setUserId] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('user_id');
                return userIdFromLocalStorage
            }
        }
    );
    const [isLoading, setIsLoading] = useState(true)
    const [reviewData, setReviewData] = useState([]);

    const [isPopupOpen, setIsPopupOpen] = useState(false);
    // User profile data load here =======================
    const fetchReviewData = async () => {
        setIsLoading(true)
        try {
            const response = await axios.get(`${BASEURL}/user/my-pending-reviews/${userId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            // console.log(response)
            setReviewData(response?.data?.data);
            setIsLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error);
            setIsLoading(false)
        }
    };
    const openPopup = () => {
        setIsPopupOpen(true);
    };
    const closePopup = () => {
        setIsPopupOpen(false);
    };
    useEffect(() => {
        if (userId) {
            fetchReviewData()
        }
    }, [userId,]);
    if (isLoading) {
        return (<Spinner></Spinner>)
    }
    // console.log(reviewData)
    return (
        <div className="flex flex-col gap-3 md:gap-5">
            {
                reviewData?.length > 0 ?
                    reviewData.map((item, index) => {
                        const formatDate = (dateString) => {
                            if (!dateString) return "";
                            const date = new Date(dateString);
                            return `Booking on ${date.getDate()} ${date.toLocaleString('en-US', { month: 'short' })} ${date.getFullYear()}`;
                          };
                          
                        return(
                            <div key={index} className='p-2 rounded px-5 md:pl-10 shadow md:shadow-lg'>
                            <h5 className="text-sm font-normal my-2">{formatDate(item?.createdAt)}</h5>
                            <div className='flex flex-col md:flex-row md:items-center justify-between text-sm'>
                                <div className="flex flex-col md:flex-row md:items-center justify-start gap-2 md:gap-4">
                                    <div className=" w-20 h-20">
                                        <Image src={item?.hotelLogoFile} width={100} height={100} className='rounded w-full object-cover'
                                            alt='Hotel-image' />
                                    </div>
                                    <div>
                                        <h5 className="text-lg">{item.hotelName}</h5>
                                        <p className='flex items-center'><span
                                            className='me-2'><IoLocationOutline /></span>{item.hotelAddress}</p>
                                    </div>
                                </div>
                                <div className='md:me-10 py-2' >
                                    <button onClick={() => openPopup()} className='bg-primary rounded text-white p-2 px-7'>Review</button>
                                </div>
                            </div>
                            {isPopupOpen && <ReviewPopup refetch={fetchReviewData} roomData={item} onClose={closePopup} />}
                        </div>
                        )
                    })
                    :
                    <h3 className='text-center text-gray-400 mt-4 py-24'>No Review available</h3>
            }
        </div>
    )
}

export default RecentReview