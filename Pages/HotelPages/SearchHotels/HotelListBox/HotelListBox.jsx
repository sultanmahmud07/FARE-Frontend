"use client"
import { useState } from "react";
import { FaList } from "react-icons/fa6";
import { FaTreeCity } from "react-icons/fa6";
import { TfiLayoutGrid2 } from "react-icons/tfi";
import { FaStar } from "react-icons/fa6";
import HotelCard from "./HotelCard/HotelCard";
import { useRouter, useSearchParams } from "next/navigation";
const HotelListBox = ({ searchHotels }) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const totalGuest = searchParams.get('total_guest');
    const adult = searchParams.get('adult');
    const child = searchParams.get('child');
    // console.log("first", searchHotels?.data)

    const [grid, setGrid] = useState(false)
    return (
        <div className="grid grid-cols-8 gap-5 mt-4 md:mt-16">
            <div className="left_filter_side col-span-2 ">
                <div className="box p-2">
                    <div className="flex flex-col gap-3">
                        <h5 className="flex items-center justify-between text-black font-semibold mb-3">
                            <p>Booking Details</p>
                            <span className="text-blue-300">Reset</span>
                        </h5>
                        <div className="ll bg-white w-full p-3 rounded-md shadow">
                            <p className="text-sm font-semibold text-[#858585]">{checkIn} - {checkOut}</p>
                        </div>
                        <div className="ll bg-white w-full p-3 rounded-md shadow">
                            <p className="text-sm font-semibold text-[#858585]">Guests - {totalGuest}<span className="font-normal">    ({adult} Adult & {child} Child)</span></p>
                        </div>
                    </div>
                    <div className="filter_map rounded-md  w-full my-5">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14602.26601777838!2d90.40310325!3d23.798446300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1684226934699!5m2!1sen!2sbd"
                            width={550}
                            height={250}
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Property Name</span>
                            </label>
                            <input onChange={(e) => (e.target.value)} type="text" className="input input-sm h-10 rounded shadow input-bordered w-full" />
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Price Per Night</span>
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="relative h-10">
                                    <span className="text-[#32353C] font-semibold text-xs absolute top-3 left-2">Min</span>
                                    <input onChange={(e) => (e.target.value)} type="text" placeholder="0" className="input pl-2 text-center input-sm h-full rounded shadow input-bordered w-full" />
                                </div>
                                <div className="relative h-10">
                                    <span className="text-[#32353C] font-semibold text-xs absolute top-3 left-2">Max</span>
                                    <input onChange={(e) => (e.target.value)} type="text" placeholder="500+" className="input pl-2 text-center input-sm h-full rounded shadow input-bordered w-full" />
                                </div>
                            </div>
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Star Rating</span>
                            </label>
                            <div className="grid grid-cols-4 gap-3">
                                <div className="flex justify-center cursor-pointer items-center gap-1 font-bold bg-white shadow rounded w-full h-10 text-[#204F5E]">
                                    <span>1</span>
                                    <span><FaStar /></span>
                                </div>
                                <div className="flex justify-center cursor-pointer items-center gap-1 font-bold bg-white shadow rounded w-full h-10 text-[#204F5E]">
                                    <span>2</span>
                                    <span><FaStar /></span>
                                </div>
                                <div className="flex justify-center cursor-pointer items-center gap-1 font-bold bg-white shadow rounded w-full h-10 text-[#204F5E]">
                                    <span>3</span>
                                    <span><FaStar /></span>
                                </div>
                                <div className="flex justify-center cursor-pointer items-center gap-1 font-bold bg-white shadow rounded w-full h-10 text-[#204F5E]">
                                    <span>4</span>
                                    <span><FaStar /></span>
                                </div>
                                <div className="flex justify-center cursor-pointer items-center gap-1 font-bold bg-white shadow rounded w-full h-10 text-[#204F5E]">
                                    <span>5</span>
                                    <span><FaStar /></span>
                                </div>
                            </div>
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Guest Rating</span>
                            </label>
                            <div className="flex flex-col gap-2">
                                <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                                    <label className="cursor-pointer justify-start gap-3 label">
                                        <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                        <span className=" text-sm  text-[#6D7991]">Excellent     (10+)</span>
                                    </label>
                                </div>
                                <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                                    <label className="cursor-pointer justify-start gap-3 label">
                                        <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                        <span className=" text-sm  text-[#6D7991]">Very Good     (8+)</span>
                                    </label>
                                </div>
                                <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                                    <label className="cursor-pointer justify-start gap-3 label">
                                        <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                        <span className=" text-sm  text-[#6D7991]">Poor     (7+)     </span>
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Cancellation option</span>
                            </label>
                            <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Fully refundable</span>
                                </label>
                            </div>
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Neighborhood</span>
                            </label>
                            <div className="flex flex-col ">
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Dhaka</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Dhanmondi</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Basundhara Residential Area</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Mohammadpur</span>
                                </label>
                            </div>
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Accommodation Type</span>
                            </label>
                            <div className="flex flex-col ">
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Hotel</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Hotel Resort</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Apartment</span>
                                </label>
                            </div>
                        </div>
                        <div className={`form-control w-full  `}>
                            <label className="label">
                                <span className="text-[#32353C] font-semibold text-sm">Additional Services</span>
                            </label>
                            <div className="flex flex-col ">
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Massage</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Room Service</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Pet-Friendly Accommodations</span>
                                </label>
                                <label className="cursor-pointer justify-start gap-3 label">
                                    <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                    <span className=" text-sm  text-[#6D7991]">Transportation Services</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="right_hotel_side col-span-6 ">
                <div className="box">
                    <div className="top_items grid grid-cols-1 md:grid-cols-2 gap-2">
                        <h5 className="text-md text-gray-400 mt-2">YOU FOUND {searchHotels?.data?.length} { searchHotels?.data.length > 0 && `ROOM FROM ৳9,000`}</h5>
                        <div className="flex items-center justify-end gap-2 md:gap-7">
                            <span>View</span>
                            <div className="flex items-center justify-center gap-2">
                                <p onClick={() => setGrid(false)} className="bg-white shadow-md text-black h-10 w-10 flex items-center justify-center rounded-md cursor-pointer text-xl font-bold"><span className=""><FaList /></span></p>
                                <p onClick={() => setGrid(true)} className="bg-white shadow-md text-black h-10 w-10 flex items-center justify-center rounded-md cursor-pointer text-xl font-bold"><span className=""><TfiLayoutGrid2 /></span></p>
                            </div>
                            <select className="select select-bordered h-10 select-sm bg-white max-w-sm shadow-md">
                                <option>Low to High</option>
                                <option>High to Low</option>
                            </select>
                        </div>
                    </div>
                    {/*<<<<<<<<<<<<<<<<<<<<<<< Hotel List Show hare >>>>>>>>>>>>>>>>>>>>>> */}
                    {
                        searchHotels?.data.length > 0 ?
                            <div className={`hotel_list_show grid gap-3 md:gap-5 pt-3 ${grid ? "grid-cols-2" : "grid-cols-1"}`}>
                                {
                                    searchHotels?.data?.map((hotel, i) => {
                                        return (
                                            <HotelCard key={hotel.id} hotel={hotel} grid={grid}></HotelCard>
                                        )
                                    })
                                }
                            </div>
                            :
                            <div className="flex items-center justify-center flex-col gap-4">
                                <p className="text-5xl text-secondary text-center my-4"><FaTreeCity /></p>
                                <h3 className="text-md text-gray-500 text-center uppercase">There are no available properties for your info</h3>
                            </div>
                    }

                </div>
            </div>
        </div>
    )
}

export default HotelListBox