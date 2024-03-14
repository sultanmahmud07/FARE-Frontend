import img1 from "@@/assets/home-img/our-services/1.png"
import img2 from "@@/assets/home-img/our-services/2.png"
import img3 from "@@/assets/home-img/our-services/3.png"
import img4 from "@@/assets/home-img/our-services/4.png"
import img5 from "@@/assets/home-img/our-services/5.png"
import Service from './Service';

const ServiceShow = () => {
    const serviceShow = [
        {
            id: 1,
            title: "Best rate guarantee",
            des: "Ensuring Your Savings, Confidence, and Satisfaction",
            img: img1,
            price: 6594,
            hotel: " AFTER HOURS RESIDENCE",
            link: "/"
        },
        {
            id: 2,
            title: "Flexible booking option",
            des: "Enjoy Hassle-Free Bookings, Zero Hidden Costs Every Reservation",
            img: img2,
            price: 6594,
            hotel: " AFTER HOURS RESIDENCE",
            link: "/"
        },
        {
            id: 3,
            title: "Reservations 24/7",
            des: "Reservations at Anyhour, Every Day, Effortlessly",
            img: img3,
            price: 6594,
            hotel: " AFTER HOURS RESIDENCE",
            link: "/"
        },
        {
            id: 4,
            title: "Standard Accomodation",
            des: "Comfort and Luxury",
            img: img4,
            price: 6594,
            hotel: " AFTER HOURS RESIDENCE",
            link: "/"
        },
        {
            id: 5,
            title: "Safety & Security",
            des: "25 hours security, Fire exit, Fire extinguisher, CCTV in common areas.",
            img: img5,
            price: 6594,
            hotel: " AFTER HOURS RESIDENCE",
            link: "/"
        },
    ]

    return (
        <div id='services_show' className='mt-4 md:mt-12 py-5'>
            <div className="main_container">
                <div className="md:grid-cols-5 grid grid-cols-2 gap-2 md:gap-5 gap-y-1 justify-between items-center">
                    {
                        serviceShow.map((data, i) => {
                            return (
                                <Service key={i} data={data}></Service>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    );
};

export default ServiceShow;