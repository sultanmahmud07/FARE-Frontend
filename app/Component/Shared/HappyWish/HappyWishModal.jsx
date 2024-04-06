"use client"

import { useState } from "react";
import { IoClose } from "react-icons/io5";
import banner from "@@/assets/logo/eid-banner.jpg"
import Image from "next/image";
import { PhotoProvider, PhotoView } from "react-photo-view";
const HappyWishModal = () => {
    const [isOpen, setIsOpen] = useState(true);

    const handleClose = () => {
        setIsOpen(false);
    };

    return (
        <>
            {isOpen && (
                <div className="fixed top-20 right-6 w-52 hidden md:block z-50 p-2 bg-white  border border-green-500 rounded-lg shadow-lg">
                    <div className="img">
                        <Image
                            src={banner}
                            alt="hotel-logo"
                            width={300}
                            height={300}
                            className="w-full"
                        />
                        {/* <PhotoProvider>
                            <PhotoView src={banner}>
                                <Image
                                    src={banner}
                                    alt="hotel-logo"
                                    width={300}
                                    height={300}
                                    className="w-full"
                                />
                            </PhotoView>
                        </PhotoProvider> */}
                    </div>
                    {/* <p className="text-green-900 font-semibold">Enjoy endless happiness on your Eid celebration.</p> */}
                    <button
                        onClick={handleClose}
                        className="absolute top-[-5px] p-[2px] right-[-5px] bg-white rounded-full text-xl focus:outline-none"
                    >
                        <IoClose />
                    </button>
                </div>
            )}
        </>
    );
};

export default HappyWishModal;
