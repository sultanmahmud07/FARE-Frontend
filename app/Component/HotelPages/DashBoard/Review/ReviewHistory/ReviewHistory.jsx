
import {IoLocationOutline} from "react-icons/io5";
import {SlDislike, SlLike} from "react-icons/sl";
import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { BASEURL } from "@/Constant";
import Spinner from "@/app/Component/Shared/Spinner";

const ReviewHistory = ({historyData}) => {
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
            //    historyData.map((item, index) => (
            //     <div className='review-reserv'>
            //         <h5 className='review-title  mt-2'>Booking on {item.date}</h5>
            //         <div className='flex items-center'>
            //             <div className='me-5'>
            //                 <Image src={item.images} width={75} height={75} className='rounded'
            //                        alt='review-image'/>
            //             </div>
            //             <div>
            //                 <h5>{item.hotelName}</h5>
            //                 <p className='flex items-center'><span
            //                     className='me-2'><IoLocationOutline/></span>{item.address}</p>
            //             </div>

            //         </div>
            //         <div className='mt-10'>
            //             <div className='flex items-center justify-between'>
            //                 <p> Rating {item.rating}</p>
            //                 <div className='flex items-center'>
            //                     <div className='flex items-center'>
            //                         <SlLike className='me-4'/>
            //                         <SlDislike className='me-4'/>
            //                     </div>
            //                     <button className='review-btn'><span className='me-2'><FaRegEdit /></span>Edit</button>
            //                 </div>
            //             </div>
            //             <div className='my-5'>
            //                 <p className='text-justify'>{item.dec}</p>
            //             </div>
            //         </div>
            //     </div>
            // ))
            <h3 className='text-center text-gray-400 mt-4 py-24'>No Review available</h3>
        }
    </div>
  )
}

export default ReviewHistory