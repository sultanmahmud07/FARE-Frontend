
import { useState } from "react";
import { FaStar } from "react-icons/fa6";

const FilterHotel = ({ filterData }) => {
    const { checkIn, checkOut, adult, child, totalGuest, setHotelName, setMinPrice, setMaxPrice, stare, setStare } = filterData;
    // const [hotelName, setHotelName] = useState("")
    // const [minPrice, setMinPrice] = useState(null)
    // const [maxPrice, setMaxPrice] = useState(null)
    // const [stare, setStare] = useState(null)
    const stareData = [
        {
            id: 1,
            stare: 1,
        },
        {
            id: 2,
            stare: 2,
        },
        {
            id: 3,
            stare: 3,
        },
        {
            id: 4,
            stare: 4,
        },
        {
            id: 5,
            stare: 5,
        },
    ]
    const handleSelectStare = (item) => {
        setStare(item.stare)
    }
    // console.log(hotelName)
    return (
        <div className="box p-2">
            <div className="flex flex-col gap-3">
                <h5 className="flex items-center justify-between text-black font-semibold mb-3">
                    <p>Booking Details</p>
                    <span className="text-blue-300">Reset</span>
                </h5>
                <div className="ll bg-white w-full p-3 rounded-md shadow">
                    <p className="text-sm font-semibold text-[#858585]">{checkIn} - {checkOut}</p>
                </div>
                <div className="ll bg-white w-full p-3 rounded-md shadow">
                    <p className="text-sm font-semibold text-[#858585]">Guests - {totalGuest}<span className="font-normal">    ({adult} Adult & {child} Child)</span></p>
                </div>
            </div>
            <div className="filter_map rounded-md  w-full my-5">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14602.26601777838!2d90.40310325!3d23.798446300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1684226934699!5m2!1sen!2sbd"
                    width={550}
                    height={250}
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
            <div className="flex flex-col gap-4">
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Property Name</span>
                    </label>
                    <input onChange={(e) => setHotelName(e.target.value)} type="text" className="input input-sm h-10 rounded shadow input-bordered w-full" />
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Price Per Night</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="relative h-10">
                            <span className="text-[#32353C] font-semibold text-xs absolute top-3 left-2">Min</span>
                            <input onChange={(e) => setMinPrice(e.target.value)} type="number" placeholder="0" className="input pl-2 text-center input-sm h-full rounded shadow input-bordered w-full" />
                        </div>
                        <div className="relative h-10">
                            <span className="text-[#32353C] font-semibold text-xs absolute top-3 left-2">Max</span>
                            <input onChange={(e) => setMaxPrice(e.target.value)} type="number" placeholder="500+" className="input pl-2 text-center input-sm h-full rounded shadow input-bordered w-full" />
                        </div>
                    </div>
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Star Rating</span>
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                        {
                            stareData.map(item => {
                                return (
                                    <div onClick={() => handleSelectStare(item)} key={item.id} className={`${stare == item.stare && "text-green-600 border-2 border-green-600 font-bold"} flex justify-center cursor-pointer items-center gap-1 font-bold bg-white shadow rounded w-full h-10 text-[#204F5E]`}>
                                        <span>{item.stare}</span>
                                        <span><FaStar /></span>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Guest Rating</span>
                    </label>
                    <div className="flex flex-col gap-2">
                        <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                            <label className="cursor-pointer justify-start gap-3 label">
                                <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                <span className=" text-sm  text-[#6D7991]">Excellent     (10+)</span>
                            </label>
                        </div>
                        <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                            <label className="cursor-pointer justify-start gap-3 label">
                                <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                <span className=" text-sm  text-[#6D7991]">Very Good     (8+)</span>
                            </label>
                        </div>
                        <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                            <label className="cursor-pointer justify-start gap-3 label">
                                <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                                <span className=" text-sm  text-[#6D7991]">Good     (7+)     </span>
                            </label>
                        </div>
                    </div>
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Cancellation option</span>
                    </label>
                    <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow">
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Fully refundable</span>
                        </label>
                    </div>
                    <div className="form-control bg-white w-full h-10 px-2 rounded-md shadow mt-2">
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Non-refundable</span>
                        </label>
                    </div>
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Neighborhood</span>
                    </label>
                    <div className="flex flex-col ">
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Dhaka</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Dhanmondi</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Basundhara Residential Area</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Mohammadpur</span>
                        </label>
                    </div>
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Accommodation Type</span>
                    </label>
                    <div className="flex flex-col ">
                    <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Hotel</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Business Hotel</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Luxury Hotel</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Resort</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Service Apartment</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Airport Hotel</span>
                        </label>
                    </div>
                </div>
                <div className={`form-control w-full  `}>
                    <label className="label">
                        <span className="text-[#32353C] font-semibold text-sm">Additional Services</span>
                    </label>
                    <div className="flex flex-col ">
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Room Service</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Pet-Friendly Accommodations</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Transportation Services</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">GYM</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">Restaurant</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">SPA</span>
                        </label>
                        <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="checkbox checkbox-sm checkbox-success" />
                            <span className=" text-sm  text-[#6D7991]">BAR</span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FilterHotel