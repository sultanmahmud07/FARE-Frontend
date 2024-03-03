"use client"
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FiCheck } from "react-icons/fi";
import { FaChartArea } from "react-icons/fa"
import defaultImage from "@@/assets/default-img/default-img.png"
import Image from "next/image";


const NewFacilityModalBox = ({ aminities, room, closeModal }) => {
    const {  title, roomFacilities, images } = room;
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: true,
        autoplay: true,
        swipeToSlide: true,
    };
  return (
    <div>
        <input type="checkbox" id="confirmation-modal" className="modal-toggle" />
        <div className="modal-box p-0 relative">
                <div className="top_bar flex items-center justify-between bg-primary p-2 px-4 font-semibold">
                    <h4 className=" text-white text-xl flex items-center gap-2 uppercase"><span><FaChartArea /></span>room information</h4>
                    <form method="dialog">
                        <button onClick={closeModal} className=" text-white mr-2 text-xl ">✕</button>
                    </form>
                    <label htmlFor="confirmation-modal"  className="btn btn-xs btn-outline btn-error   flex items-center gap-1">Ok</label>
                </div>
                <div className="modult_containt ">
                    <div className="bg-white grid grid-cols-1 md:grid-cols-2">
                        <div className="">
                            <div className="img_slider">
                                <div className="h-44 md:h-40 lg:min-h-64 ">
                                    {
                                        images[0]?.imageUrl ?
                                            <Image  
                                                src={images[0]?.imageUrl}
                                                alt="logo"
                                                width={400}
                                                height={400}
                                                className="w-full h-full md:rounded-b-md"
                                            />
                                            :
                                            <Image
                                                src={defaultImage}
                                                alt="logo"
                                                width={400}
                                                height={400}
                                                className="w-full h-full md:rounded-b-md"
                                            />

                                    }
                                </div>
                                {/* <div className="single_product_details">
                                    <Slider {...settings}>
                                        {
                                            images.map((item, i) => {
                                                return (
                                                    <div key={i} className="relative">
                                                        <Image
                                                            src={item.imageUrl}
                                                            alt={"image"}
                                                            width={400}
                                                            height={400}
                                                            className="w-full "
                                                        />

                                                        <div className="flex items-center justify-center w-full absolute left-0 bottom-7">
                                                            <h5 className="text-sm md:text-lg font-semibold text-center text-white bg-secondary p-1 md:p2 w-3/4 ">3100 low-rise</h5>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </Slider>
                                </div> */}


                            </div>
                            <div className="room_facility rounded-md p-5">
                                <h3 className="md:text-2xl  text-center text-black">{title}</h3>
                                <div className="bg-[#F8F8F8] p-2 px-4">
                                    <h6 className="text-center text-sm uppercase font-normal mb-3 text-primary">The highlights</h6>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {roomFacilities?.slice(0, 8)?.map((item, i) => <span key={i} className="text-xs font-semibold capitalize text-[#53624E]">{item?.facility_item},</span>)}
                                    </div>
                                </div>
                                <div className="room_aminities grid grid-cols-2 gap-2 md:gap-y-3 py-2 md:mt-2">
                                    {
                                        aminities?.map((item, i) => {
                                            return (
                                                <div key={i} className="flex items-center gap-2 md:gap-3">
                                                    <Image
                                                        src={item.icon}
                                                        alt="logo"
                                                        width={100}
                                                        height={100}
                                                        className="w-3 md:w-4"
                                                    />
                                                    <span className="text-xs font-semibold">{item.title}</span>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                <div className="review">
                                    <h4 className="my-3">Guest Review (0)</h4>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#F8F8F8] p-2 md:p-3 ">
                            <h3 className="md:text-2xl  text-center text-black">{"Room Amenities"}</h3>
                            {/* <div className="facility grid grid-cols-2 gap-2 md:gap-7 bg-white p-5 rounded-md">
                                    {
                                      transformedData?.map((facility, i) => {
                                        return(
                                            <div key={i} className="ll">
                                                <p className="text-black font-semibold my-2">{facility?.facility_title}</p>
                                                <div className="flex flex-col gap-2">
                                                    {
                                                        facility?.facility_items?.map((item, i) => {
                                                            // console.log(item)
                                                            return(
                                                                <span>{item?.facility_item}</span>
                                                            )
                                                        })
                                                    }
                                                    
                                                </div>
                                            </div>
                                        )
                                      })  
                                    }
                            </div> */}
                            <div className="py-8 bg-white p-5 h-full rounded-md">
                                <div className="grid grid-cols-2 gap-2 ">
                                    {
                                        roomFacilities?.map((item, i) => {
                                            return (
                                                <p key={i} className='flex items-center gap-2 text-sm text-black'><span className="text-green-500"><FiCheck /></span>{item?.facility_item}</p>

                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default NewFacilityModalBox