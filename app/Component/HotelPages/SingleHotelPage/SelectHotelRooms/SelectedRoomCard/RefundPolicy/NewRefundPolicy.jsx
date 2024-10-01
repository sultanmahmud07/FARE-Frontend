import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlineLocalPolice } from "react-icons/md";

const NewRefundPolicy = ({policy, closeModal}) => {
  // console.log(policy);
  const router = useRouter()
  const searchParams = useSearchParams()
  const startDate = searchParams.get('checkin');
     // Add 5 days to the initial date
     const initialDate = new Date(startDate);
     const fullRe = new Date(initialDate.getTime() - 3 * 24 * 60 * 60 * 1000);
     const halfRe = new Date(initialDate.getTime() - 1 * 24 * 60 * 60 * 1000);
 
     // Format the date as "Month day" (e.g., "January 8")
     const options = { month: 'long', day: 'numeric' };
     const fullRefund = fullRe.toLocaleDateString('en-US', options);
     const halfRefund = halfRe.toLocaleDateString('en-US', options);
     const noRefund = initialDate.toLocaleDateString('en-US', options);
     
//   const data = [
//     {
//       id: 1,
//       title: "Full Refund",
//       des: `You will receive a complete refund if you cancel your reservation by ${fullRefund}. Times are in accordance with local time on the property.`,
//       date: `${fullRefund}`,
//       time: "Before 72 hours "
//     },
//     {
//       id: 1,
//       title: "Half Refund",
//       des: `You will receive a half refund if you cancel your reservation by ${halfRefund}. Times are in accordance with local time on the property.`,
//       date: `${halfRefund}`,
//       time: "Before 24 hours "
//     },
//     {
//       id: 1,
//       title: "No Refund",
//       des: "You won't receive a refund after that.",
//       date: `${noRefund}`,
//       time: "Within 24 hours or After"
//     },
//   ]
  return (
    <div>
      {/* <button onClick={() => document.getElementById('refund_modal').showModal()} className="flex items-center gap-1 text-primary font-semibold text-xs cursor-pointer uppercase my-2"><span>More details on all policy options</span><span><IoIosArrowForward /></span></button> */}
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      <dialog id="refund_modal" className="modal ">
        <div className="modal-box p-0 relative">
          <div className="top_bar flex items-center justify-between bg-primary p-2 px-4 font-semibold">
            <h4 className=" text-white text-xl flex items-center uppercase gap-2"><span><MdOutlineLocalPolice /></span>cancellation & refund policy</h4>
            <form method="dialog">
              <button  onClick={closeModal} className=" text-white mr-2 text-xl ">✕</button>
            </form>
          </div>
          <div className="modult_containt bg-white">
            {/* <h4 className=' p-2 rounded-md shadow text-center mb-2 uppercase w-full mt-5'>refundable & cancellation policy</h4> */}
            <ul className="list-disc flex mb-5 flex-col gap-4 ml-5 text-sm p-2 my-3">
              {
                policy.map((item, i) => {
                  return (
                    <li key={i}>{item.item}</li>
                  )
                })
              }
            </ul>
          </div>
        </div>
      </dialog>
    </div>
  )
}

export default NewRefundPolicy