"use client"
import React, { useState } from 'react';
import fareAds from "@@/assets/home-img/ads/ads.png";
import Image from 'next/image';
import { FaRegCirclePlay } from "react-icons/fa6";

const FareAds = () => {
    const [showVideo, setShowVideo] = useState(false);

    const handleClick = () => {
        setShowVideo(true);
    };

    const handleClose = () => {
        setShowVideo(false);
    };

    return (
        <div id='fare_ads' className='my-2 md:my-8 mt-5 md:mt-10'>
            <div className="main_container">
                <div className="relative">
                    <div className="img-container cursor-pointer relative" onClick={handleClick}>
                        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                            <span className='text-2xl md:text-4xl lg:text-5xl text-white font-bold'><FaRegCirclePlay /></span>
                        </div>
                        <Image
                            src={fareAds}
                            alt="logo"
                            width={1200}
                            height={400}
                            className="w-full"
                        />
                    </div>
                    {showVideo && (
                        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-10">
                            <div className="bg-white  max-w-screen-md max-h-screen-lg rounded-lg relative overflow-hidden">
                                <button className="absolute top-2 right-1  rounded-full text-white" onClick={handleClose}>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                                <iframe
                                    width="560"
                                    height="315"
                                    src="https://www.youtube.com/embed/JOQ0cSVLaJE"
                                    title="Fulfilling Travel Dreams with Fare"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FareAds;
