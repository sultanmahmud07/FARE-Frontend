"use client"
import f1 from "@@/assets/home-img/Testimonial/1.png"
import f2 from "@@/assets/home-img/Testimonial/2.png"
import f3 from "@@/assets/home-img/Testimonial/3.png"
import f4 from "@@/assets/home-img/Testimonial/4.png"
import f5 from "@@/assets/home-img/Testimonial/5.png"
import f6 from "@@/assets/home-img/Testimonial/6.png"
import icon from "@@/assets/home-img/Testimonial/icon.png"
// import img5 from "@@/assets/home-img/our-accomodation/5.png"
// import img6 from "@@/assets/home-img/our-accomodation/6.png"
import arafat from "@@/assets/home-img/Testimonial/arafat.png"
import ashfak from "@@/assets/home-img/Testimonial/ashfak.png"
import imran from "@@/assets/home-img/Testimonial/imran.jpeg"
import mezba from "@@/assets/home-img/Testimonial/mezba.png"
import muntasir from "@@/assets/home-img/Testimonial/muntasir.png"
import nasim from "@@/assets/home-img/Testimonial/nasim.png"
import pomal from "@@/assets/home-img/Testimonial/pomal.png"
import ruhul from "@@/assets/home-img/Testimonial/ruhul.png"
import sultan from "@@/assets/home-img/Testimonial/sultan.png"
import shimul from "@@/assets/home-img/Testimonial/shimul.jpeg"
import yeasin from "@@/assets/home-img/Testimonial/yeasin.png"
import rahim from "@@/assets/home-img/Testimonial/rahim.png"

import TestimonitalSider from "./TestimonialSlider"
import { useEffect, useState } from "react"
import Image from "next/image"
import Rating from "@/app/Component/Shared/Rating/Rating"
const Testimonial = () => {
    const [showTestimonial, setShowTestimonial] = useState({
        id: 1,
        name: "Mezbahuddin Ahmad",
        des: "I will book again because fare.com.bd booking process is very fast and smooth",
        img: mezba,
        rating: 4.5,
        link: "/"
    })
    const testimonial = [
        {
            id: 1,
            name: "Mezbahuddin Ahmad",
            des: "I will book again because fare.com.bd booking process is very fast and smooth",
            img: mezba,
            rating: 4.5,
            link: "/"
        },
        {
            id: 2,
            name: "Abdul Rahim",
            des: "I booked my hotel on midnight time, they were available. It's appreciable.",
            img: rahim,
            rating: 5,
            link: "/"
        },
        {
            id: 3,
            name: "Asfaqur Rahman",
            des: "I visited a few other websites including fare.com.bd, which I found the fare.com.bd prices to be affordable.",
            img: ashfak,
            rating: 4.5,
            link: "/"
        },
        {
            id: 4,
            name: "Ruhul Amin",
            des: "Fare.com.bd is a hassle-free booking system.",
            img: ruhul,
            rating: 3.5,
            link: "/"
        },
        {
            id: 5,
            name: "Arafat Chowdhury",
            des: "I used lots of online travel agency websites, but fare.com.bd is much more user-friendly.",
            img: arafat,
            rating: 4.5,
            link: "/"
        },
        {
            id: 6,
            name: "Yeasin Arafat",
            des: "Should add a app, it will be easier to book.",
            img: yeasin,
            rating: 5,
            link: "/"
        },
        {
            id: 7,
            name: "Sultan Mahmud",
            des: "Postponed and canceled both options are available, which is good.",
            img: shimul,
            rating: 4.5,
            link: "/"
        },
        {
            id: 8,
            name: "Nasim Arafat Himel",
            des: "Apart from my room booking, they have the opportunity to add some additional services. It was very easy to confirm my booking.",
            img: nasim,
            rating: 4,
            link: "/"
        },
        {
            id: 9,
            name: "Pomel",
            des: "My booking experience was very good, request fare.com.bd to keep this customer service continuously.",
            img: pomal,
            rating: 4.5,
            link: "/"
        },
        {
            id: 10,
            name: "Muntasir",
            des: "I booked my groupe guest booking, it's was very smooth process",
            img: muntasir,
            rating: 4.5,
            link: "/"
        },
        {
            id: 11,
            name: "Md Imran Hossain",
            des: "Seamless booking experience with great deals and excellent customer service!",
            img: imran,
            rating: 5,
            link: "/"
        },
    ]

    // console.log(showTestimonial.name)
    return (
        <div id='testimonial' className='py-5 md:py-10 lg:pt-16 '>
            <div className="main_container">
                <div className=''>
                    <div className='text-center md:py-5 md:mb-5'>
                        <h2 className='text-center text-2xl lg:text-3xl font-semibold pt-3 '>Customer <span className='text-primary'>Says</span></h2>
                    </div>
                    <TestimonitalSider showTestimonial={showTestimonial} setShowTestimonial={setShowTestimonial} data={testimonial}></TestimonitalSider>
                    <div className="show flex items-center justify-center">
                        {
                            showTestimonial?.id &&
                            <div className="w-full md:w-1/2">
                                <div className=" my-2 flex items-center justify-center">
                                    <Image height={100} width={100} className='promo-image w-10'  src={icon} alt='promotion Data' />
                                </div>
                                <h5 className="text-center my-2  capitalize md:text-md font-semibold ">{showTestimonial?.name}</h5>
                                <h6 className="flex items-center justify-center my-2"><Rating rating={showTestimonial?.rating}></Rating></h6>
                                <p className="text-center text-xs md:text-sm md:pt-2">{showTestimonial?.des}</p>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonial