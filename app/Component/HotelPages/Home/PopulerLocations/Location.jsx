"use client"
import Image from 'next/image'
import Link from 'next/link';
import { useState } from 'react';


const Location = ({ data }) => {
	const [descriptionDetails, setdescriptionDetails] = useState(false);
  const { name, description, link, image } = data;

  // console.log(image, 'images')

  // console.log(data, 'popular location...')
  return (
    <div className="ml-6 pt-5">
      <div className='location_card z-30 '>
        <div className="img w-full relative">
          <div className="location_border  w-full h-full absolute top-[-10px] left-[-10px]"></div>
          <Image
            src={image}
            alt="logo"
            width={600}
            height={900}
            className="w-full "
          />
        </div>
        <div className="p-3 ">
          <Link href={link} target='blank'><h3 className='text-[#204F5E] hover:text-secondary transition text-xl md:py-2 uppercase text-center'>{name}</h3></Link>
          <p className={`text-xs hidden md:block text-[#5A8695] text-center ${descriptionDetails && "bg-base-100"}`}>
            {description?.length > 140 ? description.substring(0, 140) : description}
            {!descriptionDetails && description?.length > 140 && (
              <>
                .. <br></br>
                <span
                  onClick={() => setdescriptionDetails((prev) => !prev)}
                  className="cursor-pointer "
                >
                  <button className='read-btn  font-semibold'>Read more</button>
                </span>
              </>
            )}
            {descriptionDetails && (
              <>
                <span>{description.substring(140, description?.length)}</span><br></br>
                <span
                  onClick={() => setdescriptionDetails((prev) => !prev)}
                  className="cursor-pointer hover:underline text-blue-700 ml-1"
                >
                  <button className='read-btn font-semibold'>Read less</button>
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Location