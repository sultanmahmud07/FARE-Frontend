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
  const defaultLocation = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.7297544220996!2d90.40193357373224!3d23.792635887156568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c419a421d7c3%3A0xf3e1145be10849d5!2sUnited%20Saud%20Group!5e0!3m2!1sen!2sbd!4v1726048853799!5m2!1sen!2sbd"
  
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
  // console.log(singleHotelData?.data?.locationSRC)
  const mapLocation = singleHotelData?.data?.locationSRC;
  return (
    <div id="hotel_details" className="grid grid-cols-1 md:gap-16 md:grid-cols-6 mt-5 md:mt-10">
      <div className="left_details md:col-span-4">
        <div className="flex justify-between">
          <div className="flex flex-col gap-3">
            <h3 className='text-[#1A1B1A] text-2xl md:text-2xl md:py-1 capitalize flex justify-between items-center'>{name}</h3>

            <div className=" flex items-center gap-2  font-semibold text-xs ">
              <Rating rating={rating}></Rating> <span>({rating ? rating : 0})</span>
              <spna className='text-xs font-semibold capitalize text-[#5A8695] '>({reviews?.length} Reviews)</spna>
            </div>
            {/* <p className="text-xs font-semibold text-primary">SEE ALL GUEST REVIEW</p> */}
            <GuestReviewShow></GuestReviewShow>
            <span className="text-xs font-semibold capitalize text-[#53624E]">{facilities?.slice(0, 4)?.map((item, i) => <span key={i}>{item?.facility_item}/</span>)}</span>
          </div>
          <div className="hotel_logo flex justify-center">
           <div className="bg-white p-2 w-auto h-12 md:h-20 rounded-md shadow">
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
          <div className="filter_map rounded-md h-40 w-full">
            <iframe
              src={mapLocation ? mapLocation : defaultLocation}
              width={550}
              height={250}
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="ll p-3">
            <p className='text-xs pt-6 text-[#5A8695] flex items-center gap-1 my-1'><span>{address}</span></p>
            <HotelNearby hotelId={_id} address={address}></HotelNearby>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelDetails