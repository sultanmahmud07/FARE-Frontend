"use client"

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";

const TestimonitalSider = ({ data, showTestimonial, setShowTestimonial }) => {

    // setShowTestimonial(data[0])
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 9,
        slidesToScroll: 2,
        initialSlide: 0,
        arrows: true,
        autoplay: true,
        swipeToSlide: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            }
        ]
    }

    const handleShowTestimonial = (item) => {

        setShowTestimonial(item)
    }
    // console.log(setShowTestimonial)
    return (
        <div className='testimonial_slider mt-3 pb-10 custom-promo'>
            <Slider {...settings}>
                {
                    data.map((item, index) => {
                        // console.log("card",item.name)
                        return (
                            <div onClick={() => handleShowTestimonial(item)} key={index} className={`testimonial_card rounded transition ${showTestimonial?.id == item?.id ? "rounded-full testimonial_active overflow-hidden" : ""}  bg-[#D5F1F1]`} >
                                <Image height={200} width={200} className='promo-image w-full' placeholder='blur' src={item.img} alt='promotion Data' />
                            </div>
                        )
                    })
                }
            </Slider>
        </div>
    );
}
export default TestimonitalSider;
