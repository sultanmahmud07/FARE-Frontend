"use client"

const AboutProperty = ({singleHotelData}) => {
    // console.log(singleHotelData.data.description)
    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow'>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>About This Property</h2>
            </div>
            <div className="col-span-6">
                <h3 className='text-base md:text-xl my-3'>{singleHotelData.data.name}</h3>
                <p id="aminity" className='text-sm md:text-base'> {singleHotelData?.data?.description} </p>
            </div>
        </div>
    )
}

export default AboutProperty