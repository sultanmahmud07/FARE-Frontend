import Image from 'next/image';
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlineRateReview } from "react-icons/md";
import profileImg from "@@/assets/profile/admin-profile-img.jpg"
import Rating from '@/app/Component/Shared/Rating/Rating';
const GuestReviewShow = ({reviews}) => {
  
    return (
        <div>
            <button onClick={() => document.getElementById('guest_review_modal').showModal()} className="flex items-center gap-1 text-primary font-semibold text-xs cursor-pointer"><span>SEE ALL GUEST REVIEW</span><span><IoIosArrowForward /></span></button>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <dialog id="guest_review_modal" className="modal ">
                <div className="modal-box p-0 relative">
                    <div className="top_bar flex items-center justify-between bg-primary p-2 px-4 font-semibold">
                        <h4 className=" text-white text-xl flex items-center gap-2"><span><MdOutlineRateReview /></span>Guest review</h4>
                        <form method="dialog">
                            <button className=" text-white mr-2 text-xl ">✕</button>
                        </form>
                    </div>
                    {
                        reviews?.length > 0 ?
                            <div className="flex flex-col gap-3 p-4">
                                {
                                    reviews?.map((review, i) => {
                                        const formatDate = (dateString) => {
                                            if (!dateString) return "";
                                            const date = new Date(dateString);
                                            return `${date.getDate()} ${date.toLocaleString('en-US', { month: 'short' })} ${date.getFullYear()}`;
                                          };
                                        return (
                                            <div key={i} className="flex gap-2 border-b p-2 shadow-sm">
                                                    <div className="review_image w-16 h-16 ">
                                                        <Image src={review?.image || profileImg} width={100} height={100} className='object-cover rounded-full w-full'
                                                            alt='user-profile' />
                                                    </div>
                                                <div className="review_content text-sm w-full">
                                                    <div className='flex justify-between w-full'>
                                                       <div className="left flex flex-col gap-1">
                                                       <p className="text-md md:text-lg text-[#1A1B1A] capitalize">{review?.userName}</p>
                                                       <span className='text-[#333333]'>{formatDate(review?.createdAt)}</span>
                                                       </div>
                                                       <div className="right_s flex flex-col items-end gap-2">
                                                       <p className='bg-[#EFEFEF] rounded px-2'>Stayed {review?.days} night in ({review?.checkIn})</p>
                                                       <Rating rating={review?.ratting || 4}></Rating>
                                                       {/* <p className='bg-[#C9C9C9] text-[#000000] p-1 px-2 rounded-lg text-end'>Good</p> */}
                                                       </div>
                                                    </div>
                                                    <p className='text-[#333333] my-3'>{review?.texts}</p>
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            :
                            <div className="modult_containt h-40 flex items-center justify-center">
                                <h6 className='text-gray-400 text-center text-lg'>No review available in this hotel</h6>
                            </div>
                    }
                </div>
            </dialog>
        </div>
    )
}

export default GuestReviewShow