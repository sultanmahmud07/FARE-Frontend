"use client"
import { FiCheck } from "react-icons/fi";

const PropertyAminities = ({singleHotelData}) => {
    console.log(singleHotelData.data) 
    return (
       <div className=" my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow ">
         <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3'>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Property Amenities</h2>
            </div>
            <div className="col-span-6">
               <div className="grid grid-cols-2 md:grid-cols-4 gap-2 py-3">
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>General Facilities & Services</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Fitness & Wellness Facilities</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Business Facilities</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Services & Extra</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Parking</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Indoor Entertainment</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Transportation</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Media & Technology</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Outdoors & Activities</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Food & Drink</p>
               </div>
            </div>
        </div>
         <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 border-t'>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Room Amenities</h2>
            </div>
            <div className="col-span-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 py-3">
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Accessibility</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Media & Technology</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Bedroom</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Food & Drink</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Bathroom</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>Services & Extra</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span>More</p>
                    {/* <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p>
                    <p className='flex items-center gap-2 text-sm'><span><FiCheck /></span> Safety & Security</p> */}
               </div>
            </div>
        </div>
       </div>
    )
}

export default PropertyAminities