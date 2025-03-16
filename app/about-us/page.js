import isoCertificate from "@@/assets/about/iso-certificate.jpg"
import Image from "next/image";

export const metadata = {
    title: "About Us | FARE - Best Online Hotel Booking Platform in Bangladesh",
    description: "Learn about FARE, Bangladesh's trusted platform for online hotel bookings. Discover our journey and commitment to providing seamless travel experiences.",
};

const AboutPage = () => {

    return (
        <div className='my-8 mt-32'>
            <div className="main_container about-us-main">
                <div className='text-center'>
                    <h1 className="text-3xl font-semibold mb-4">FARE</h1>
                    <h2 className="text-3xl font-semibold mb-4">About Us</h2>
                </div>
                <p className="text-md mb-4">
                    FARE is a brand of <strong>United Saud Group</strong> and it is the fast and secure Online Travel Agency (OTA) in Bangladesh. FARE can solve and take care your Hotel Booking, Flight Booking and Car rental services in Bangladesh. We have dedicated 24/7 support team for provide your any accommodations and travel solutions. With FARE website, you can easily book any domestic hotel booking & car rental booking, Domestic & international flight booking.
                </p>
                <p className="text-md mb-4">
                    You will receive instant confirmation through SMS and Email after issuing the booking. It should be save your money and valuable time.
                </p>
                <p className="text-md mb-4">
                    FARE with features like real time hotel, flight, car rental search, best budget booking for stay & travel, standard service, and many more. We are working day & night to make it more user friendly for our valuable customer.
                </p>
                <p className="text-md">
                    FARE are committed to provide best service. So, people are enjoying a new travel experience with us.
                </p>
                <p className="text-md mt-2 font-bold">
                    Trade License No: TRAD/DNCC/063722/2022
                </p>
            </div>
            <div className="main_container px-6 md:px-8">
                <h3 className="text-3xl font-semibold my-2 md:my-4">An ISO-certified company</h3>
                <div>
                    <Image
                        src={isoCertificate}
                        width={1000}
                        hei={1200}
                        alt="An ISO-certified company"
                        className="w-full"
                    />
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
