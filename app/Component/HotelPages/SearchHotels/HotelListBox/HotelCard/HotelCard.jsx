"use client"

import { useRouter, useSearchParams } from "next/navigation";
import Rating from "@/app/Component/Shared/Rating/Rating";
import Image from "next/image";
import { IoLocationSharp } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";
import Link from "next/link";
import img1 from "@@/assets/home-img/our-accomodation/1.png"
import f1 from "@@/assets/home-img/our-accomodation/facilities/1.png"
import f2 from "@@/assets/home-img/our-accomodation/facilities/2.png"
import f3 from "@@/assets/home-img/our-accomodation/facilities/3.png"
import f4 from "@@/assets/home-img/our-accomodation/facilities/4.png"
import f5 from "@@/assets/home-img/our-accomodation/facilities/5.png"
import f6 from "@@/assets/home-img/our-accomodation/facilities/6.png"
import defaultImage from "@@/assets/default-img/default-img.png"
import RedirectBtn from "./RedirectBtn";
import { useState } from "react";

const HotelCard = ({ grid, hotel }) => {
    const { name, id, description: des, images, logo, slag, address: location, price, email, rating } = hotel;
    const [bookClicked, setBookClicked] = useState(false)
    const router = useRouter()
    const searchParams = useSearchParams()
    // Access the query parameters
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const totalRooms = searchParams.get('total_rooms');
    const rooms = searchParams.get('rooms');
    const adult = searchParams.get('adult');
    const child = searchParams.get('child');
    const childAges = searchParams.get('child_ages');
    const totalGuest = searchParams.get('total_guest');
    const img = img1;
    const facilities = [f1, f2, f3, f4, f5, f6]
    const facilityName = ["4 STAR", "Bathroom Facilities", "Bedroom Facilities", " Media & Technology",]

    const handleReditectHotel = () => {
        setBookClicked(true)
        // Construct the query parameters
        const queryParams = `checkin=${checkIn}&checkout=${checkOut}&search=&rooms=${rooms}&child_ages=${childAges}&total_rooms=${totalRooms}&adult=${adult}&child=${child}&total_guest=${totalGuest}`;
        // Construct the final URL
        const url = `/hotel/${slag}?${queryParams}`;
        router.push(url);
    }
    return (
        <div className={`hotel_card shadow-md bg-white grid grid-cols-1 rounded-md ${grid ? "md:grid-cols-1" : "md:grid-cols-6 md:gap-2"}`}>
            <div className="img col-span-2">
                <div className="img h-full">
                    {
                        images[0]?.imageUrl ?
                            <Image
                                src={images[0]?.imageUrl}
                                alt="image"
                                width={400}
                                height={400}
                                className="w-full h-full md:rounded-l-md"
                            />
                            :
                            <Image
                                src={defaultImage}
                                alt="image"
                                width={400}
                                height={400}
                                className="w-full h-full md:rounded-l-md"
                            />
                    }

                </div>
            </div>
            <div className="contain col-span-4">
                <div className={`containt   grid grid-cols-1  ${grid ? "md:grid-cols-1" : "md:grid-cols-6 md:gap-2"}`}>
                    <div className={`col-span-4 border_hotel_card p-2`}>
                        <h3 onClick={handleReditectHotel} className='text-[#204F5E] cursor-pointer hover:text-secondary text-xl md:text-2xl md:py-1 capitalize flex justify-between items-center'>{name}<spna className='text-xs font-semibold capitalize text-[#5A8695] '>(142 Reviews)</spna></h3>
                        <p className='text-sm text-[#5A8695] flex items-center gap-1 my-2'><span className='text-base'><IoLocationSharp /></span><span>{location}</span></p>
                        <p className='text-sm text-[#A6ABB4]'>{des.slice(0, 100)}</p>
                        <div className="facilities  flex items-center  gap-2 md:gap-5  md:my-2">
                            {
                                facilities?.map((facility, i) => {
                                    return (
                                        <div key={i} className="bg-[#D5F1F1]  p-2 flex items-center justify-center rounded-md">
                                            <Image
                                                src={facility}
                                                alt="logo"
                                                width={50}
                                                className="w-4  rounded-t-md"
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className="facilities grid grid-cols-2  gap-2  p-2 ">
                            {
                                facilityName?.map((name, i) => {
                                    return (
                                        <div key={i} className="flex items-center text-gray-400 text-xs gap-2 uppercase">
                                            <span><FaCheck /></span>
                                            <span>{name}</span>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                    <div className={`col-span-2 p-2`}>

                        <div className=" flex items-center gap-2  px-2 font-semibold text-sm mb-2 md:mb-4 md:my-2">
                            <Rating rating={rating}></Rating> <span>({rating})</span>
                        </div>
                        <span className="bg-green-600 text-white font-bold text-xs rounded-sm p-[2px] my-4 px-3">50% OFF </span>
                        <p className='text-sm text-[#A6ABB4] mt-3 my-1'>Starts from </p>
                        <p className="text-[#204F5E] text-sm font-bold"><del> BDT {price + price}</del><span className='text-sm font-normal text-gray-400 '>/per night</span></p>
                        <p className="text-[#204F5E] text-sm font-bold mt-3"> BDT {price}<span className='text-sm font-normal text-gray-400 '>/per night</span></p>
                        <div className="bottom flex justify-between items-center border-t-2 mt-2 pt-2 text-[#204F5E] text-xl  font-semibold">
                            {/* <RedirectBtn slag={slag}></RedirectBtn> */}
                            <button disabled={bookClicked} onClick={handleReditectHotel} type="button" className='btn h-9 bg-black text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>
                                {bookClicked ? "Loading.." : "Book now"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HotelCard


{/* <div className='p-1 rounded-md bg-white'>
<div className="img relative">
    <div className="absolute top-2 right-2 bg-white flex items-center gap-2 rounded-2xl px-2 font-semibold text-sm">
        <Rating rating={rating}></Rating> <span>({rating})</span>
    </div>
    <Image
        src={img}
        alt="logo"
        width={600}
        placeholder="blur"
        className="w-full  rounded-t-md"
        sizes="100vw"
    />
</div>
<div className="facilities bg-[#EAFBFB] flex items-center justify-between gap-2  p-2 ">
    {
        facilities.map((facility, i) => {
            return (
                <div key={i} className="">
                    <Image
                        src={facility}
                        alt="logo"
                        width={600}
                        placeholder="blur"
                        className="w-6  rounded-t-md"
                        sizes="100vw"
                    />
                </div>
            )
        })
    }
</div>
<div className="containt p-2">
    <h3 className='text-[#204F5E] text-xl md:py-2 uppercase '>{name}</h3>
    <p className='text-sm text-[#5A8695]'>{des}</p>
    <p className='text-sm text-[#5A8695] flex items-center gap-1 my-2 md:mt-3'><span className='text-base'><IoLocationSharp /></span><span>{location}</span></p>
</div>
<div className="bottom flex justify-between items-center border-t-2 p-2 text-[#204F5E] text-xl  font-semibold">
    <p> BDT {price}<span className='text-sm font-normal'>/per night</span></p>
    <button type="button" className='btn btn-primary btn-outline btn-sm'>Book now</button>
</div>
</div> */}