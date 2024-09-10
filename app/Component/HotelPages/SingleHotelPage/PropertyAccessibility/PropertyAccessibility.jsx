

const PropertyAccessibility = ({hotelAccessibility}) => {
    // console.log(hotelAccessibility)
    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow '>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Accessibility</h2>
            </div>
            <div className="col-span-6">
                <p className='text-xs md:text-sm my-3'>{hotelAccessibility?.data?.title}</p>
            <div className="l">
                <h3 id="policies" className='my-2 md:my-3 text-sm'>COMMON AREAS & ROOM</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2">
                    {
                        hotelAccessibility?.data?.description?.map((item, i) => {
                            return(      
                                <p key={item?._id} className='text-sm'>{item?.item}</p>
                            )
                        })
                    }
                    
                </div>
            </div>
            </div>
        </div>
    )
}

export default PropertyAccessibility