import Image from 'next/image'
import React from 'react'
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
import gym from "@@/assets/single-hotel/populer-aminities/gym.png"

const PopularAminity = ({amenities}) => {
    const allAmenities = [
        {
          id: 1,
          name: "Pool",
          icon: pa1
        },
        {
          id: 2,
          name: "Breakfast",
          icon: pa2
        },
        {
          id: 3,
          name: "Free WiFi",
          icon: pa3
        },
        {
          id: 4,
          name: "Parking",
          icon: pa4
        },
        {
          id: 5,
          name: "Restaurant",
          icon: pa5
        },
        {
          id: 6,
          name: "SPA",
          icon: pa6
        },
        {
          id: 7,
          name: "Bar",
          icon: pa7
        },
        {
          id: 8,
          name: "Laundry",
          icon: pa8
        },
        {
          id: 9,
          name: "Housekeeping",
          icon: pa9
        },
        {
          id: 8,
          name: "Air conditioning",
          icon: pa10
        },
        {
          id: 11,
          name: "GYM",
          icon: gym
        },
        {
          id: 12,
          name: "24/7 front desk",
          icon: pa12
        },
      ]
      
    const selectAmenities = [
        {
            id: 1,
            name: "Pool",
        },
        {
            id: 2,
            name: "Breakfast",
        },
        {
            id: 3,
            name: "Free WiFi",
        },
        {
            id: 4,
            name: "Parking",
        },
        {
            id: 5,
            name: "Restaurant",
        },
        {
            id: 6,
            name: "SPA",

        },
        {
            id: 7,
            name: "Bar",

        },
        {
            id: 8,
            name: "Laundry",

        },
        {
            id: 9,
            name: "Housekeeping",

        },
        {
            id: 10,
            name: "Air conditioning",

        },
        {
            id: 11,
            name: "GYM",

        },
        {
            id: 12,
            name: "24/7 front desk"
          },
    ]
        // Filter out items from allAmenities that also exist in selectAmenities
        const filteredAmenities = allAmenities.filter(item => amenities.some(selected => selected.id === item.id));
  return (
    <div className="aminities my-2">
    <h4 className="text-[#1A1B1A] font-semibold py-2 md:py-6">Popular Amenities</h4>
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 p-2 bg-[#D5F1F1]">
      {
        filteredAmenities?.map((item, i) => {
          return (
            <div id="aminity" key={i} className="flex  text-sm flex-col items-center justify-start gap-2 bg-white p-3 ">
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
  )
}

export default PopularAminity