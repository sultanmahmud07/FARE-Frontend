"use client"
import React, {useState} from 'react';
import image from "@@/assets/profile/admin-profile-img.jpg"
import {IoLocationOutline} from "react-icons/io5";
import {SlDislike, SlLike} from "react-icons/sl";
import { FaRegEdit } from "react-icons/fa";
import Image from "next/image";
import ReviewPopup from "@/app/Component/HotelPages/DashBoard/Review/ReviewPopup";
import ReviewHistory from './ReviewHistory/ReviewHistory';
import RecentReview from './RecentReview/RecentReview';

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
                   <RecentReview reviewData={reviewData}></RecentReview>
                }
                {activeTab === 1 &&
                 <ReviewHistory historyData={historyData}></ReviewHistory>
                }
            </div>
            {/* <div className='popupwindow'>
               {isPopupOpen && <ReviewPopup onClose={closePopup} />}
            </div> */}
        </div>
    );
};

export default Review;
