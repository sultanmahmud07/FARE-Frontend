"use client"
import Image from "next/image"
import defaultImage from "@@/assets/default-img/default-img.png"
import imgIcon from "@@/assets/single-hotel/more-img.png"
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { useState } from "react";

const HotelImages = ({ singleHotelData }) => {
    const [showHidden, setShowHidden] = useState(false);
    const { hotelId, name, images, price, description, slag, rating, address, facilities, policies, accessibility } = singleHotelData?.data;

    const primaryImage = images[0]?.imageUrl
    const imgDemo = [1, 2, 3, 4];
    // console.log("first", singleHotelData)
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            <div id="hotel_overview" className="larg_img h-40 md:h-full cursor-pointer lg:h-[22.3rem]">
                <PhotoProvider>
                    <PhotoView src={primaryImage ? primaryImage : defaultImage}>
                        <Image
                            src={primaryImage ? primaryImage : defaultImage}
                            alt="logo"
                            width={600}
                            height={400}
                            // placeholder="blur"
                            className="w-full  h-full"
                        />
                    </PhotoView>
                </PhotoProvider>
            </div>
            <PhotoProvider>
                <div className="four_larg_img grid grid-cols-2  gap-1 w-full relative">
                    {
                        images?.slice(1)?.map((img, index) => {
                            // const imageUrlWithoutDoubleSlashes = img?.imageUrl.replace(/\/\/+/g, '/');
                            return (
                                <div style={{ display: index < 4 || showHidden ? 'block' : 'none' }} key={index} className="s_img cursor-pointer w-full h-20 md:h-40 lg:h-[11rem]">
                                    <PhotoView src={img?.imageUrl}>
                                        <Image
                                            src={img?.imageUrl}
                                            alt="logo"
                                            width={600}
                                            height={400}
                                            // placeholder="blur"
                                            className="w-full h-full"
                                        />
                                    </PhotoView>
                                </div>
                            );
                        })
                    }
                    {
                        images?.length > 4 &&
                        <div className="absolute bottom-2 right-2 flex items-center  p-3 px-6 rounded-md bg-[#0000008f] text-white gap-2">
                            <Image
                                src={imgIcon}
                                alt="logo"
                                width={50}
                                placeholder="blur"
                                className="w-4 "
                                sizes="100vw"
                            />
                            <span className="text-sm font-semibold">{images?.length - 4}+</span>
                        </div>
                    }
                </div>
            </PhotoProvider>
        </div>

    )
}

export default HotelImages