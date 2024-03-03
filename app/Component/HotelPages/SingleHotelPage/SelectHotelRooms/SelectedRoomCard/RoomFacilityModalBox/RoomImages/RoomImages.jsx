"use client"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import defaultImage from "@@/assets/default-img/default-img.png"
import { PhotoProvider, PhotoView } from "react-photo-view";

const RoomImagesSlider = ({ data }) => {
    // console.log(data);
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: true,
        autoplay: true,
        swipeToSlide: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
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
                    initialSlide: 1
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
    };


    return (
        <div className=''>
             <PhotoProvider>
           <Slider {...settings}>
                {
                    data?.map((image, i) => {
                        return (
                            <div key={i} className="h-52 md:h-60 lg:min-h-80 ">
                                 {/* <PhotoView src={image?.imageUrl}> */}
                                <Image
                                    src={image?.imageUrl}
                                    alt="logo"
                                    width={400}
                                    height={400}
                                    className="w-full h-full md:rounded-b-md"
                                />
                                {/* </PhotoView> */}
                            </div>
                        )
                    })
                }
            </Slider>
            </PhotoProvider>
        </div>
    );
}
export default RoomImagesSlider;
