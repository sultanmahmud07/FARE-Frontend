import './card.css';
import Image from 'next/image';
import Link from 'next/link';
import moment from "moment/moment";

const Card = ({ deals }) => {
    const { id, title, des, image, price, link, hotel  } = deals
    const start = new Date();
    const end = moment().add(2, "days").toDate();
    // Format the date
    const checkIn = start?.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });


    const checkOut = end?.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });
    const url = `/hotel/${"slag"}?checkin=${checkIn}&checkout=${checkOut}&search=&rooms=1,1&child_ages=,&total_rooms=1&adult=1&child=0&total_guest=1`

    // console.log(deals);
    return (
        <div className="card-b  w-full relative rounded-xl">
            <Image
                src={image}
                alt={title}
                width={600}
                height={600}
                className="w-full h-[15rem] md:h-[20rem] lg:h-[23rem]"
            />
            <Link href={`/hotel${link}`}>
                <div className="card-text-b  flex items-center justify-center flex-col w-full h-full text-white">
                    <h2 className="card-title gap-8 text-base text-center md:text-2xl font-bold shadow-md text-white uppercase md:my-2">{title}</h2>
                    {/* <p className='text-white text-sm hidden md:block'><span>{"A luxurious accomodation for two person in the banani diplomatic zone"}</span></p>
                    <p className='text-white font-semibold mt-2'>50% off </p> */}
                    <p className='text-white text-sm font-semibold my-2'>BDT {price} / per night </p>
                    <h5 className='text-white text-xs md:text-sm md:my-2'>{hotel}</h5>
                    <div className="w-full mt-4 md:mt-8">
                        <button className='btn btn-xs md:btn-sm bg-white text-black w-full '>BOOK ROOM</button>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Card;