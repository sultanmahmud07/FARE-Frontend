
import { IoLocationOutline } from "react-icons/io5";
import { SlDislike, SlLike } from "react-icons/sl";
import { FaRegEdit } from "react-icons/fa";
import Image from "next/image";
import { useEffect, useState } from "react";
import Spinner from "@/app/Component/Shared/Spinner";
import { BASEURL } from "@/Constant";
import axios from "axios";

const RecentReview = ({ reviewData: reviewDataDemo }) => {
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
    // User profile data load here =======================
    const fetchReviewData = async () => {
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
            setReviewData(response?.data?.data);
            setIsLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error);
            setIsLoading(false)
        }
    };
    useEffect(() => {
        if (userId) {
            fetchReviewData()
        }
    }, [userId]);
    if (isLoading) {
        return (<Spinner></Spinner>)
    }
    return (
        <div>
            {
                // reviewDataDemo.map((item, index) => (
                //     <div className='review-reserv'>
                //         <h5 className='review-title'>Booking on {item.date}</h5>
                //         <div className='flex items-center justify-between'>
                //             <div>
                //                 <Image src={item.images} width={75} height={75} className='rounded'
                //                     alt='review-image' />
                //             </div>
                //             <div>
                //                 <h5>{item.hotelName}</h5>
                //                 <p className='flex items-center'><span
                //                     className='me-2'><IoLocationOutline /></span>{item.address}</p>
                //             </div>
                //             <div className='me-10' >
                //                 <button className='review-btn'>Review</button>
                //             </div>
                //         </div>
                //     </div>
                // ))
                <h3 className='text-center text-gray-400 mt-4 py-24'>No Review available</h3>
            }
        </div>
    )
}

export default RecentReview