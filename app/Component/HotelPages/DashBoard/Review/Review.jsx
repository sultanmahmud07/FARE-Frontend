"use client"
import React, {useState} from 'react';
import image from "@@/assets/profile/admin-profile-img.jpg"
import {IoLocationOutline} from "react-icons/io5";
import {SlDislike, SlLike} from "react-icons/sl";
import { FaRegEdit } from "react-icons/fa";
import Image from "next/image";
import ReviewPopup from "@/app/Component/HotelPages/DashBoard/Review/ReviewPopup";

const Review = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [isPopupOpen, setIsPopupOpen] = useState(false);


    const handleTabClick = (index) => {
        setActiveTab(index);
    };
    const openPopup = () => {
        setIsPopupOpen(true);
    };

    const closePopup = () => {
        setIsPopupOpen(false);
    };
    const tabs = [
        {label: 'Review'},
        {label: 'History'},
    ];

    const reviewData = [
        {
            date: ' 13 jan 2024',
            images: image,
            hotelName: 'After Hours Residence',
            address: 'House: 12, Road: 18, Block: A, Banani'
        },
        {
            date: ' 13 jan 2024',
            images: image,
            hotelName: 'After Hours Residence',
            address: 'House: 12, Road: 18, Block: A, Banani'
        },
        {
            date: ' 13 jan 2024',
            images: image,
            hotelName: 'After Hours Residence',
            address: 'House: 12, Road: 18, Block: A, Banani'
        },
    ]


    const historyData = [
        {
            date: ' 13 jan 2024',
            images: image,
            hotelName: 'After Hours Residence',
            address: 'House: 12, Road: 18, Block: A, Banani',
            rating: 5,
            dec: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
        },
        {
            date: ' 13 jan 2024',
            images: image,
            hotelName: 'After Hours Residence',
            address: 'House: 12, Road: 18, Block: A, Banani',
            rating: 5,
            dec: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
        },
        {
            date: ' 13 jan 2024',
            images: image,
            hotelName: 'After Hours Residence',
            address: 'House: 12, Road: 18, Block: A, Banani',
            rating: 5,
            dec: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
        },
    ]
    return (
        <div className='review-section-main'>
            <ul className='review-tab'>
                <li
                    className={` py-2 flex-1 bg-[#F3FDFD] list-item ${activeTab === 0 ? 'active text-primary' : ''}`}
                    onClick={() => handleTabClick(0)}
                >
                    <div className='flex items-center justify-center'>
                        <a className='label-design'>
                            {tabs[0].label}
                        </a>
                        {/* <span className='ms-3 all-review-number'>0</span> */}
                    </div>
                </li>

                <li
                    className={` py-2 flex-1 bg-[#F3FDFD] list-item ${activeTab === 1 ? 'active text-primary' : ''}`}
                    onClick={() => handleTabClick(1)}
                >
                    <a className='label-design-two'>
                        {tabs[1].label}
                    </a>
                </li>

            </ul>
            <div className='mt-5'>
                {activeTab === 0 &&
                    // reviewData.map((item, index) => (
                    //     <div className='review-reserv'>
                    //         <h5 className='review-title'>Booking on {item.date}</h5>
                    //         <div className='flex items-center justify-between'>
                    //             <div>
                    //                 <Image src={item.images} width={75} height={75} className='rounded'
                    //                        alt='review-image'/>
                    //             </div>
                    //             <div>
                    //                 <h5>{item.hotelName}</h5>
                    //                 <p className='flex items-center'><span
                    //                     className='me-2'><IoLocationOutline/></span>{item.address}</p>
                    //             </div>
                    //             <div className='me-10' onClick={openPopup}>
                    //                 <button className='review-btn'>Review</button>
                    //             </div>
                    //         </div>
                    //     </div>
                    // ))
                    <h3 className='text-center text-gray-400 mt-4 py-24'>No Review available</h3>
                }
                {activeTab === 1 &&
                    // historyData.map((item, index) => (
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
            {/*<div className='popupwindow'>*/}
            {/*    {isPopupOpen && <ReviewPopup onClose={closePopup} />}*/}
            {/*</div>*/}
        </div>
    );
};

export default Review;
