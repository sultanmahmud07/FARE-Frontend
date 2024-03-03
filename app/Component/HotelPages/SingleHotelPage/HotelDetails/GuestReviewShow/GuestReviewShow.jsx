import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlineRateReview } from "react-icons/md";

const GuestReviewShow = () => {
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
                    <div className="modult_containt h-40 flex items-center justify-center">
                        <h6 className='text-gray-400 text-center text-lg'>No review available in this hotel</h6>
                    </div>
                </div>
            </dialog>
    </div>
  )
}

export default GuestReviewShow