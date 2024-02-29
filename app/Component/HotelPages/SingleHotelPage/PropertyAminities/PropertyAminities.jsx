"use client"
import { FiCheck } from "react-icons/fi";

const PropertyAminities = ({ singleHotelData }) => {
    // console.log(singleHotelData.data.roomFacilities)
    return (
        <div  className=" my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow ">
            <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3'>
                <div className="col-span-2">
                    <h2 className='text-2xl my-3'>Property Amenities</h2>
                </div>
                <div id="accessibility" className="col-span-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 py-3">
                        {
                            singleHotelData?.data?.facilities?.map((item, i)=> {
                                return(
                                    <p key={i} className='flex items-center gap-2 text-sm'><span className="text-green-500 font-semibold"><FiCheck /></span>{item?.facility_item}</p>

                                )
                            })
                        }
                    </div>
                </div>
            </div>
            <div className='grid  grid-cols-1 md:grid-cols-8 md:gap-3 border-t'>
                <div className="col-span-2">
                    <h2 className='text-2xl my-3'>Room Amenities</h2>
                </div>
                <div className="col-span-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 py-3">
                        {
                            singleHotelData?.data?.roomFacilities?.map((item, i)=> {
                                return(
                                    <p key={i} className='flex items-center gap-2 text-sm'><span className="text-green-500 font-semibold"><FiCheck /></span>{item?.facility_item}</p>

                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PropertyAminities