"use client"

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import Image from "next/image";
import Link from 'next/link';
// import TimeAgo from 'timeago-react';
const BlogsSlider = ({ data }) => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: true,
        autoplay: true,
        swipeToSlide: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    }

    return (
        <div className=''>
            <Slider {...settings}>
                {
                    data?.data?.map((item, index) => {
                        return (
                            <div key={index} className="blog_card p-3 md:py-6 h-full">
                                <div className="blog h-full bg-white p-2 rounded-md shadow-md">
                                    <div className="topll flex items-center gap-3 p-2 bg-[#EAFBFB] rounded-t-md">
                                        <p className='flex items-center gap-2 text-xs font-semibold'><span className='bg-white h-6 w-6 rounded-full flex items-center justify-center'><FaRegUser /></span> <span className=''>{item.created_by}</span></p>
                                        <p className='flex items-center gap-2 text-xs font-semibold'><span className='bg-white h-6 w-6 rounded-full flex items-center justify-center'><CiCalendar /></span> <span className=''>
                                            {/* {item.createdAt} */}
                                            {/* <TimeAgo
                                                datetime={item.createdAt}
                                                locale='vi'
                                            /> */}
                                        </span></p>
                                    </div>
                                    <div className="p-4">
                                        <h4 className='mb-2 text-[#204F5E]'>{item.title.slice(0, 50)}</h4>
                                        <p className='text-xs '>{item?.description.slice(0, 100)}</p>
                                        <div className="bottom_border border-t mt-2 pt-2">
                                            <Link href={"/"}> <p className='flex items-center gap-3 text-sm font-semibold'>
                                                <span>Read more</span>
                                                <span><FaArrowRight /></span>
                                            </p></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </Slider>
        </div>
    );
}
export default BlogsSlider;
