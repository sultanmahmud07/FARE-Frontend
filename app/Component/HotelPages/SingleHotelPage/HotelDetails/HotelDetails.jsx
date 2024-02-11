import Rating from "@/app/Component/Shared/Rating/Rating"
import pa1 from "@@/assets/single-hotel/populer-aminities/1.png"
import pa2 from "@@/assets/single-hotel/populer-aminities/2.png"
import pa3 from "@@/assets/single-hotel/populer-aminities/3.png"
import pa4 from "@@/assets/single-hotel/populer-aminities/4.png"
import pa5 from "@@/assets/single-hotel/populer-aminities/5.png"
import pa6 from "@@/assets/single-hotel/populer-aminities/6.png"
import pa7 from "@@/assets/single-hotel/populer-aminities/7.png"
import pa8 from "@@/assets/single-hotel/populer-aminities/8.png"
import pa9 from "@@/assets/single-hotel/populer-aminities/9.png"
import pa10 from "@@/assets/single-hotel/populer-aminities/10.png"
import pa11 from "@@/assets/single-hotel/populer-aminities/11.png"
import pa12 from "@@/assets/single-hotel/populer-aminities/12.png"
import { IoLocationSharp } from "react-icons/io5";
import Image from "next/image"

const HotelDetails = ({singleHotelData}) => {
  // console.log("hotelTopData:", singleHotelData.data)
  const {hotelId, name, images, price, description, slag, rating, address, facilities, policies,accessibility} = singleHotelData?.data;
  const populerAminities = [
    {
      id: 1,
      name: "Pool",
      icon: pa1
    },
    {
      id: 1,
      name: "Breakfast",
      icon: pa2
    },
    {
      id: 1,
      name: "Free WiFi",
      icon: pa3
    },
    {
      id: 1,
      name: "Parking",
      icon: pa4
    },
    {
      id: 1,
      name: "Restaurant",
      icon: pa5
    },
    {
      id: 1,
      name: "SPA",
      icon: pa6
    },
    {
      id: 1,
      name: "Bar",
      icon: pa7
    },
    {
      id: 1,
      name: "Laundry",
      icon: pa8
    },
    {
      id: 1,
      name: "Housekeeping",
      icon: pa9
    },
    {
      id: 1,
      name: "Air conditioning",
      icon: pa10
    },
    {
      id: 1,
      name: "Business center",
      icon: pa11
    },
    {
      id: 1,
      name: "24/7 front desk",
      icon: pa12
    },
  ]
  return (
    <div id="hotel_details" className="grid grid-cols-1 md:gap-16 md:grid-cols-6 mt-5 md:mt-10">
      <div className="left_details md:col-span-4">
        <div className="flex flex-col gap-3">
          <h3 className='text-[#1A1B1A] text-2xl md:text-3xl md:py-1 capitalize flex justify-between items-center'>{name}</h3>

          <div className=" flex items-center gap-2  font-semibold text-sm ">
            <Rating rating={rating}></Rating> <span>({rating})</span>
            <spna className='text-xs font-semibold capitalize text-[#5A8695] '>(142 Reviews)</spna>
          </div>
          <span className="text-xs font-semibold text-[#53624E]">Private Pool / Ocean View / Single Level</span>
          <p className="text-xs font-semibold text-primary">SEE ALL GUEST REVIEW</p>
        </div>
        {/* aminity */}
        <div className="aminities my-2">
          <h4 className="text-[#1A1B1A] font-semibold py-2 md:py-6">Popular Amenities</h4>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 p-2 bg-[#D5F1F1]">
            {
              populerAminities.map((item, i) => {
                return (
                  <div key={i} className="flex  text-sm flex-col items-center justify-start gap-2 bg-white p-3 ">
                    <Image
                      src={item.icon}
                      alt="logo"
                      width={100}
                      placeholder="blur"
                      className="w-6"
                      sizes="100vw"
                    />
                    <p className="text-xs text-black">{item.name}</p>
                  </div>
                )
              })
            }
          </div>
        </div>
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
           <h4 className="text-black font-semibold my-2 mt-4">What’s Nearby</h4>
           <div className="flex flex-col gap-2">
           <p className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{"House: 12, Road: 18, Block: A, Banani"}</span></p>
           <p className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{"House: 12, Road: 18, Block: A, Banani"}</span></p>
           <p className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{"House: 12, Road: 18, Block: A, Banani"}</span></p>
           <p className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{"House: 12, Road: 18, Block: A, Banani"}</span></p>
           <p className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{"House: 12, Road: 18, Block: A, Banani"}</span></p>
           <p className='text-sm text-[#5A8695] flex items-center gap-1 '><span className='text-base'><IoLocationSharp /></span><span>{"House: 12, Road: 18, Block: A, Banani"}</span></p>
           </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelDetails