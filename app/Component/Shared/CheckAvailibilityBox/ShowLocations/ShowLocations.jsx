
import { FaSearchLocation } from "react-icons/fa";
import { RiHotelFill } from "react-icons/ri";
import { FaChartArea } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { FaTreeCity } from "react-icons/fa6";

const ShowLocations = ({ locations,setLocations, setSearchInputValue, setMyLocation, setSelectedLocation, isLoading }) => {
const hotel = <RiHotelFill />
const location = <FaSearchLocation />
const county = <FaMapLocationDot />
const city = <FaTreeCity />
const area = <FaChartArea />
const subArea = <FaSearchLocation />
    const handleSelectLocation = (location) => {
        setSelectedLocation(location)
        setSearchInputValue(location.name)
        setMyLocation(location)
        setLocations(null)
        localStorage.setItem("location", JSON.stringify(location))
    }
    return (
        <div className='search_box bg-white text-xs p-4 rounded shadow-md w-full md:w-80 max-h-[400px] z-30 absolute top-20 left-0'>
            <div className="flex flex-col gap-0">
                {
                    locations?.map((location, i) => {
                        return (
                            <div key={i} onClick={() => handleSelectLocation(location)} className="location hover:bg-[#E9F8FD] relative p-2 rounded-sm cursor-pointer ">
                                <h6 className='flex items-center gap-2'>
                                    <span className='text-secondary'>
                                        {
                                            location?.level == "Country" && county ||  location?.level == "City" && city ||   location?.level == "Area" && area ||  location?.level == "Sub-Area" && subArea ||   location?.level == "Hotel" && hotel
                                        }
                                        </span>
                                   <span className=""> {location?.name}</span>
                                    </h6>
                                <span className='text-[10px]'>{location?.parent}</span>
                                <span className='absolute top-2 right-1 bg-white text-[10px]  text-success border border-success rounded-full px-2 p-[0px] '>{location?.level}</span>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default ShowLocations