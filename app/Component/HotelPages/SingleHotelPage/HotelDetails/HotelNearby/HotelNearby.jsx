"use client"
import { IoIosArrowForward } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";
import { BASEURL } from "@/Constant";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaChartArea } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";
import { IoRestaurantSharp } from "react-icons/io5";

const HotelNearby = ({ hotelId, address }) => {
    const [nearby, setNearby] = useState([])

    // User profile data load here =======================
    const hotelNearbyData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/user/nearby/${hotelId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            //   console.log(response)
            setNearby(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    useEffect(() => {
        hotelNearbyData()
    }, [hotelId]);
    // console.log(nearby)
    return (
        <div className="nearby">
            {
                nearby?.slice(0, 1)?.map((data, i) => {
                    // console.log(data)
                    return (
                        <div key={data._id}>
                            <h4 className="text-black font-semibold my-2 mt-4">{data?.nearby_title}</h4>
                            <div className="flex flex-col gap-2">
                                {
                                    data?.nearby_items?.slice(0, 4)?.map((item, i) => {
                                        return (
                                            <p key={item._id} className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{item?.title}</span></p>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    )
                })
            }
            <button onClick={() => document.getElementById('nearby_modal').showModal()} className="flex items-center gap-1 text-primary font-semibold text-xs pt-5 ml-2 cursor-pointer"><span>SEE MORE</span><span><IoIosArrowForward /></span></button>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <dialog id="nearby_modal" className="modal ">
                <div className="modal-box p-0 relative">
                    <div className="top_bar flex items-center justify-between bg-primary p-2 px-4 font-semibold">
                        <h4 className=" text-white text-xl flex items-center gap-2"><span><FaChartArea /></span>Explore the area</h4>
                        <form method="dialog">
                            <button className=" text-white mr-2 text-xl ">✕</button>
                        </form>
                    </div>
                    <div className="modult_containt">
                        <div className="bg-white">
                            <div className="filter_map rounded-md  w-full ">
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
                            <div className=" p-2 px-4">
                                <p className='text-sm text-[#5A8695] flex items-center gap-1 my-2'><span>{address}</span></p>
                                <div className="">
                                    {
                                        nearby?.map((data, i) => {
                                            // console.log(data)
                                            return (
                                                <div key={data._id}>
                                                    <h4 className="text-black font-semibold my-2 mt-4 flex items-center gap-3"><span className="text-xl">
                                                       {
                                                        data?.nearby_title == "What’s Nearby" &&  <IoLocationSharp />  ||
                                                        data?.nearby_title == "Restaurants" && <IoRestaurantSharp />  ||
                                                        data?.nearby_title == "Getting Around" &&  <FaChartArea />  
                                                       }
                                                    </span>{data?.nearby_title}
                                                    </h4>
                                                    <div className="flex flex-col gap-2 ml-5">
                                                        {
                                                            data?.nearby_items?.map((item, i) => {
                                                                return (
                                                                    <p key={item._id} className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-[#48bb57]'><FaCheck /></span><span>{item?.title}</span></p>
                                                                )
                                                            })
                                                        }
                                                    </div>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </dialog>
        </div>
    )
}

export default HotelNearby