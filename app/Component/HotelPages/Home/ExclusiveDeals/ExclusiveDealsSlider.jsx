"use client"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Card from "./Card/Card";

const ExclusiveDealsSlider = ({ data }) => {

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
                    slidesToShow: 3,
                    slidesToScroll: 3,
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
        <div className='pt-5 hidden md:block'>
            <Slider {...settings}>
                {
                    data?.map((deals, i) => {
                        return (
                            <div
                                key={i}
                                className="block p-2 mb-5">
                                <Card
                                    deals={deals}
                                ></Card>
                            </div>
                        )
                    })
                }
            </Slider>
        </div>
    );
}
export default ExclusiveDealsSlider;
