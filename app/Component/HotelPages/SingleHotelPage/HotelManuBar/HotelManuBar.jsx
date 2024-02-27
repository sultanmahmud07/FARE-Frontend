import Link from "next/link"



const HotelManuBar = () => {
    return (
       <div className="hidden md:block sticky top-[70px] left-0 ">
         <div className=" w-full flex items-center justify-between bg-[#F1F1F1]">
            <ul className="flex items-center gap-2 md:gap-6 lg:gap-12 flex-wrap text-black p-2 md:p-4 text-xs md:text-sm uppercase">
                <li><Link href={""} className="text-primary  font-semibold">Overview</Link></li>
                <li><Link href={""}>Rooms</Link></li>
                <li><Link href={""}>Amenities</Link></li>
                <li><Link href={""}>Accessibility</Link></li>
                <li><Link href={""}>Policies</Link></li>
            </ul>
            <div className="bottom  flex justify-between items-center  text-[#204F5E] text-xl w-40 font-semibold">
                <Link href={``} className="w-full hidden md:block"><button type="button" className='btn h-10 rounded-md shadow-md bg-black text-white  uppercase text-xs hover:bg-black  transition btn-sm w-full'>Book now</button></Link>
            </div>
        </div>
       </div>
    )
}

export default HotelManuBar