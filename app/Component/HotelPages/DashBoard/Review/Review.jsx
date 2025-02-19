"use client"
import React, {useState} from 'react';
import ReviewHistory from './ReviewHistory/ReviewHistory';
import RecentReview from './RecentReview/RecentReview';

const Review = () => {
    const [activeTab, setActiveTab] = useState(0);
    const handleTabClick = (index) => {
        setActiveTab(index);
    };
    const tabs = [
        {label: 'Review'},
        {label: 'History'},
    ];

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
                   <RecentReview></RecentReview>
                }
                {activeTab === 1 &&
                 <ReviewHistory></ReviewHistory>
                }
            </div>
        </div>
    );
};

export default Review;
