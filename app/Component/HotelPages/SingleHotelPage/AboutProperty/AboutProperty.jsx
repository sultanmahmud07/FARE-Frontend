"use client"

const AboutProperty = ({singleHotelData}) => {
    // console.log(singleHotelData.data)
    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow'>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>About This Property</h2>
            </div>
            <div className="col-span-6">
                <h3 className='text-base md:text-xl my-3'>{singleHotelData.data.name}</h3>
                <p className='text-sm md:text-base'>{singleHotelData.data.name}, a 4-star hotel is conveniently located in the diplomatic area of Banani and Gulshan in Dhaka, Bangladesh. On the edge of beautiful Gulshan lake and the next to the American Club. It is only 10 minutes’ drive from one of the best shopping areas in Dhaka and 20 minutes’ drive from the Hazrat Shahjalal International Airport, Dhaka. As our valued guest we are committed to create an environment of security and wellbeing throughout your stay. To ensure safety of our guests, the entire hotel is equipped with modern firefighting system. There are round the clock security guards and CCTV monitoring also. The hotel features distinctive western architecture with 46 well-appointed rooms and suites. Our all-day-dining restaurant offers an interactive buffet-style concept and a creative chart menu. All our rooms are one of its kind, featuring contemporary style bedrooms, luscious bathrooms and is crusted with the most modern room amenities and facilities complemented by breathtaking interior.</p>
            </div>
        </div>
    )
}

export default AboutProperty