"use client"
import Rating from "@/app/Component/Shared/Rating/Rating"
import Image from "next/image"
import HotelNearby from "./HotelNearby/HotelNearby"
import { BASEURL } from "@/Constant"
import axios from "axios"

import defaultImage from "@@/assets/default-img/default-img.png"
import { useEffect, useState } from "react"
import PopularAminity from "./PopularAminity/PopularAminity"
import GuestReviewShow from "./GuestReviewShow/GuestReviewShow"

const HotelDetails = ({ singleHotelData }) => {
  const [reviews, setReviews] = useState([])
  const { hotelId, _id, name, logo, images, price, amenities, description, slag, rating, address, facilities, policies, accessibility } = singleHotelData?.data;
// console.log(singleHotelData.data.logo)
  const fetchReviewData = async () => {
    try {
      const response = await axios.get(`${BASEURL}/user/hotel-review/${_id}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem("token")
          }
        }
      );
      // console.log(response)
      setReviews(response?.data?.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  useEffect(() => {
    if (_id) {
      fetchReviewData()
    }
  }, [_id]);
  // console.log(amenities)
  return (
    <div id="hotel_details" className="grid grid-cols-1 md:gap-16 md:grid-cols-6 mt-5 md:mt-10">
      <div className="left_details md:col-span-4">
        <div className="flex justify-between">
          <div className="flex flex-col gap-3">
            <h3 className='text-[#1A1B1A] text-2xl md:text-3xl md:py-1 capitalize flex justify-between items-center'>{name}</h3>

            <div className=" flex items-center gap-2  font-semibold text-sm ">
              <Rating rating={rating}></Rating> <span>({rating ? rating : 0})</span>
              <spna className='text-xs font-semibold capitalize text-[#5A8695] '>({reviews?.length} Reviews)</spna>
            </div>
            {/* <p className="text-xs font-semibold text-primary">SEE ALL GUEST REVIEW</p> */}
            <GuestReviewShow></GuestReviewShow>
            <span className="text-xs font-semibold capitalize text-[#53624E]">{facilities?.slice(0, 4)?.map((item, i) => <span key={i}>{item?.facility_item}/</span>)}</span>
          </div>
          <div className="hotel_logo flex justify-center">
           <div className="bg-white p-2 w-auto h-14 md:h-24 rounded-md shadow">
           <Image
              // src={logo ? "https://data.fare.com.bd/uploads/FARE.BD-1710921529938-460146854logo.jpeg" : defaultImage}
              src={logo ? logo : defaultImage}
              alt="hotel-logo"
              width={100}
              height={96} 
              className="rounded w-auto h-full"
            />
           </div>
          </div>
        </div>
        {/* aminity */}
        <PopularAminity amenities={amenities}></PopularAminity>
      </div>
      <div className="right_side md:col-span-2">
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
          <div className="ll p-3">
            <p className='text-sm text-[#5A8695] flex items-center gap-1 my-2'><span>{address}</span></p>
            <HotelNearby hotelId={_id} address={address}></HotelNearby>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelDetails