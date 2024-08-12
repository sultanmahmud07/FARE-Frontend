import Rating from '@/app/Component/Shared/Rating/Rating';
import Image from 'next/image';
import { IoLocationSharp } from "react-icons/io5";
import defaultImage from "@@/assets/default-img/default-img.png"
import f1 from "@@/assets/home-img/our-accomodation/facilities/1.png"
import f2 from "@@/assets/home-img/our-accomodation/facilities/2.png"
import f3 from "@@/assets/home-img/our-accomodation/facilities/3.png"
import f4 from "@@/assets/home-img/our-accomodation/facilities/7.png"
import f5 from "@@/assets/home-img/our-accomodation/facilities/8.png"
import f6 from "@@/assets/home-img/our-accomodation/facilities/6.png"
import Link from 'next/link';
import moment from "moment/moment";
const AccommodationCard = ({ data }) => {
    const { images, id, description, name, slag, rating, address, price, logo } = data;
    const facilities = [f1, f2, f3, f4, f5, f6]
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
    // const url = `/hotel/${slag}?checkin=${checkIn}&checkout=${checkOut}&search=&rooms=1,1&child_ages=,&total_rooms=1&adult=1&child=0&total_guest=1`
    const url = `/hotel/${slag}`

    // console.log("Top Hotels:", images[0]?.imageUrl)
    return (
        <div className="block w-full h-full">
            <div className='p-1 mx-[6px] rounded-md h-full bg-white relative pb-14'>
                <div className="img relative lg:h-52 ">
                    <div className="absolute top-2 right-2 bg-white flex items-center gap-2 rounded-2xl px-2 font-semibold text-sm">
                        <Rating rating={rating}></Rating> <span>({rating ? rating : 0})</span>
                    </div>
                    {
                        images[0]?.imageUrl ?
                            <Image
                                src={images[0]?.imageUrl}
                                alt={`${name} image`}
                                width={300}
                                height={100}
                                className="w-full h-full md:rounded-t-md"
                            />
                            :
                            <Image
                                src={defaultImage}
                                alt="Hotel-image"
                                width={300}
                                height={200}
                                className="w-full h-full md:rounded-t-md"
                            />

                    }
                </div>
                <div className="facilities bg-[#EAFBFB] flex items-center justify-between gap-2  p-2 ">
                    {
                        facilities.map((facility, i) => {
                            return (
                                <div key={i} className="">
                                    <Image
                                        src={facility}
                                        alt="logo"
                                        width={50}
                                        className="w-5  rounded-t-md"
                                    />
                                </div>
                            )
                        })
                    }
                </div>
                <div className="containt p-2">
                    <h3 className='text-[#204F5E] text-sm md:text-md md:py-2 uppercase '>{name}</h3>
                    <p className='text-xs text-[#5A8695]'>{description.slice(0, 70)}</p>
                    <p className='text-xs text-[#5A8695] flex items-start gap-1 my-2 md:mt-3'><span className='text-base'><IoLocationSharp /></span><span>{address}</span></p>

                </div>
                <div className="bottom absolute bottom-0 left-0 w-full border-t-2 p-2 bg-white">
                    <p className='text-[10px] text-[#5A8695]'>(Price includes TAX & Services)</p>
                    <div className=" flex justify-between items-center  text-[#0a181d] text-sm  font-semibold">
                        <p> BDT {price ? price.toFixed(0) : 0.00}<span className='text-sm font-normal'>/per night</span></p>
                        <Link href={url}><button type="button" className='btn btn-primary btn-outline btn-xs'>Book now</button></Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AccommodationCard